package com.agencyhub.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "contact_inquiries")
@Getter @Setter @NoArgsConstructor
public class ContactInquiry {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    private String phone;
    private String subject;

    @Column(length = 4000, nullable = false)
    private String message;

    private LocalDateTime createdAt = LocalDateTime.now();
    private Boolean resolved = false;
}
