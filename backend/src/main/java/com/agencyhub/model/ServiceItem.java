package com.agencyhub.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "services")
@Getter @Setter @NoArgsConstructor
public class ServiceItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    /** Emoji or icon shown on the card, e.g. "🚀" */
    private String icon;

    /** Free-text pricing label, e.g. "Starting at ₹25,000" */
    private String priceLabel;

    private Integer displayOrder = 0;
    private Boolean active = true;
}
