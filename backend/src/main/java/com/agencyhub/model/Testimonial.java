package com.agencyhub.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "testimonials")
@Getter @Setter @NoArgsConstructor
public class Testimonial {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String authorName;

    private String authorRole;
    private String company;

    @Column(length = 2000, nullable = false)
    private String quote;

    /** 1 to 5 */
    private Integer rating = 5;

    private Integer displayOrder = 0;
    private Boolean active = true;
}
