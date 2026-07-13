package com.clinicflow.notification.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "appointment_id", nullable = false)
    private Long appointmentId;

    @Column(name = "recipient_name", nullable = false)
    private String recipientName;

    @Column(name = "recipient_contact", nullable = false)
    private String recipientContact;

    @Column(nullable = false)
    private String type; // SMS, EMAIL

    @Column(nullable = false, length = 1000)
    private String message;

    @Column(name = "sent_time")
    private LocalDateTime sentTime;

    private String status; // SENT, DELIVERED, FAILED

    @PrePersist
    protected void onSend() {
        this.sentTime = LocalDateTime.now();
        if (this.status == null) {
            this.status = "DELIVERED";
        }
    }
}
