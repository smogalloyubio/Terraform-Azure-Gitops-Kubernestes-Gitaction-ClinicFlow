package com.clinicflow.appointment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationRequestDTO {
    private Long appointmentId;
    private String recipientName;
    private String recipientContact;
    private String type; // SMS, EMAIL
    private String message;
}
