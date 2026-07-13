package com.clinicflow.appointment.service;

import com.clinicflow.appointment.dto.AppointmentDTO;
import com.clinicflow.appointment.dto.NotificationRequestDTO;
import com.clinicflow.appointment.entity.Appointment;
import com.clinicflow.appointment.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${services.patient-url}")
    private String patientUrl;

    @Value("${services.doctor-url}")
    private String doctorUrl;

    @Value("${services.notification-url}")
    private String notificationUrl;

    public List<AppointmentDTO> getAllAppointments() {
        return appointmentRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public AppointmentDTO getAppointmentById(Long id) {
        Appointment appt = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        return convertToDTO(appt);
    }

    public AppointmentDTO bookAppointment(AppointmentDTO dto) {
        // 1. Verify Patient exists via REST API call to Patient Service
        try {
            restTemplate.getForObject(patientUrl + "/" + dto.getPatientId(), Object.class);
        } catch (Exception e) {
            throw new RuntimeException("Validation failed: Patient with id " + dto.getPatientId() + " does not exist.");
        }

        // 2. Verify Doctor exists via REST API call to Doctor Service
        try {
            restTemplate.getForObject(doctorUrl + "/" + dto.getDoctorId(), Object.class);
        } catch (Exception e) {
            throw new RuntimeException("Validation failed: Doctor with id " + dto.getDoctorId() + " does not exist.");
        }

        // 3. Save Appointment
        Appointment appointment = convertToEntity(dto);
        appointment.setStatus("CONFIRMED");
        Appointment savedAppt = appointmentRepository.save(appointment);

        // 4. Fire Notification simulation request asynchronously via REST API to Notification Service
        try {
            // Retrieve patient contact info for dispatch
            Object patientObj = restTemplate.getForObject(patientUrl + "/" + dto.getPatientId(), Object.class);
            
            NotificationRequestDTO notificationRequest = NotificationRequestDTO.builder()
                    .appointmentId(savedAppt.getId())
                    .recipientName("Patient Profile " + dto.getPatientId())
                    .recipientContact("patient" + dto.getPatientId() + "@clinicflow.org")
                    .type("EMAIL")
                    .message("ClinicFlow: Your appointment #" + savedAppt.getId() + " is confirmed for " + savedAppt.getAppointmentTime() + ".")
                    .build();

            restTemplate.postForObject(notificationUrl, notificationRequest, Object.class);
        } catch (Exception e) {
            System.err.println("Non-blocking notification routing failure: " + e.getMessage());
        }

        return convertToDTO(savedAppt);
    }

    public AppointmentDTO updateAppointmentStatus(Long id, String status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        
        appointment.setStatus(status);
        Appointment updatedAppt = appointmentRepository.save(appointment);

        // Trigger transition alerts
        try {
            NotificationRequestDTO notificationRequest = NotificationRequestDTO.builder()
                    .appointmentId(updatedAppt.getId())
                    .recipientName("Patient Profile")
                    .recipientContact("patient@clinicflow.org")
                    .type("SMS")
                    .message("ClinicFlow Notice: Appointment #" + updatedAppt.getId() + " status updated to " + status + ".")
                    .build();

            restTemplate.postForObject(notificationUrl, notificationRequest, Object.class);
        } catch (Exception e) {
            System.err.println("Non-blocking status alert failure: " + e.getMessage());
        }

        return convertToDTO(updatedAppt);
    }

    public void cancelAppointment(Long id) {
        updateAppointmentStatus(id, "CANCELLED");
    }

    private AppointmentDTO convertToDTO(Appointment appt) {
        return AppointmentDTO.builder()
                .id(appt.getId())
                .patientId(appt.getPatientId())
                .doctorId(appt.getDoctorId())
                .appointmentTime(appt.getAppointmentTime())
                .status(appt.getStatus())
                .description(appt.getDescription())
                .createdDate(appt.getCreatedDate())
                .build();
    }

    private Appointment convertToEntity(AppointmentDTO dto) {
        return Appointment.builder()
                .id(dto.getId())
                .patientId(dto.getPatientId())
                .doctorId(dto.getDoctorId())
                .appointmentTime(dto.getAppointmentTime())
                .status(dto.getStatus())
                .description(dto.getDescription())
                .build();
    }
}
