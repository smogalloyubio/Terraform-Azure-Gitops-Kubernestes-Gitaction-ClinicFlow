package com.clinicflow.notification.controller;

import com.clinicflow.notification.entity.Notification;
import com.clinicflow.notification.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    @GetMapping
    public ResponseEntity<List<Notification>> getAllNotifications() {
        return ResponseEntity.ok(notificationRepository.findAll());
    }

    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<List<Notification>> getNotificationsByAppointment(@PathVariable Long appointmentId) {
        return ResponseEntity.ok(notificationRepository.findByAppointmentId(appointmentId));
    }

    @PostMapping
    public ResponseEntity<Notification> createNotification(@RequestBody Notification notification) {
        Notification savedNotification = notificationRepository.save(notification);
        
        // Log to console for simulation verification
        System.out.println(">>> CLINICFLOW DISPATCHED NOTIFICATION:");
        System.out.println(">>> RECIPIENT: " + savedNotification.getRecipientName() + " (" + savedNotification.getRecipientContact() + ")");
        System.out.println(">>> TYPE: " + savedNotification.getType());
        System.out.println(">>> MESSAGE: " + savedNotification.getMessage());
        System.out.println(">>> STATUS: " + savedNotification.getStatus());
        
        return ResponseEntity.status(HttpStatus.CREATED).body(savedNotification);
    }
}
