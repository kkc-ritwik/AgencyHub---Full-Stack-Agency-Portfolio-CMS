package com.agencyhub.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "projects")
@Getter @Setter @NoArgsConstructor
public class Project {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String category;

    @Column(length = 2000)
    private String description;

    @Column(length = 1000)
    private String imageUrl;

    private String clientName;

    @Column(length = 1000)
    private String projectUrl;

    private Boolean featured = false;
    private Integer displayOrder = 0;
}
