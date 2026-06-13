package com.agencyhub.controller;

import com.agencyhub.model.*;
import com.agencyhub.repository.*;
import jakarta.validation.Valid;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/** Endpoints consumed by the public website. No authentication required. */
@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final ServiceItemRepository services;
    private final ProjectRepository projects;
    private final TestimonialRepository testimonials;
    private final TeamMemberRepository team;
    private final SiteSettingRepository settings;
    private final ContactInquiryRepository inquiries;

    public PublicController(ServiceItemRepository services, ProjectRepository projects,
                            TestimonialRepository testimonials, TeamMemberRepository team,
                            SiteSettingRepository settings, ContactInquiryRepository inquiries) {
        this.services = services;
        this.projects = projects;
        this.testimonials = testimonials;
        this.team = team;
        this.settings = settings;
        this.inquiries = inquiries;
    }

    private static final Sort BY_ORDER = Sort.by("displayOrder").ascending();

    @GetMapping("/services")
    public List<ServiceItem> services() {
        return services.findAll(BY_ORDER).stream()
                .filter(s -> Boolean.TRUE.equals(s.getActive()))
                .collect(Collectors.toList());
    }

    @GetMapping("/projects")
    public List<Project> projects() {
        return projects.findAll(BY_ORDER);
    }

    @GetMapping("/testimonials")
    public List<Testimonial> testimonials() {
        return testimonials.findAll(BY_ORDER).stream()
                .filter(t -> Boolean.TRUE.equals(t.getActive()))
                .collect(Collectors.toList());
    }

    @GetMapping("/team")
    public List<TeamMember> team() {
        return team.findAll(BY_ORDER);
    }

    @GetMapping("/settings")
    public Map<String, String> settings() {
        return settings.findAll().stream()
                .collect(Collectors.toMap(SiteSetting::getSettingKey,
                        s -> s.getSettingValue() == null ? "" : s.getSettingValue()));
    }

    public record ContactRequest(
            @jakarta.validation.constraints.NotBlank String name,
            @jakarta.validation.constraints.NotBlank @jakarta.validation.constraints.Email String email,
            String phone,
            String subject,
            @jakarta.validation.constraints.NotBlank String message) {
    }

    @PostMapping("/contact")
    public Map<String, String> contact(@Valid @RequestBody ContactRequest request) {
        ContactInquiry inquiry = new ContactInquiry();
        inquiry.setName(request.name());
        inquiry.setEmail(request.email());
        inquiry.setPhone(request.phone());
        inquiry.setSubject(request.subject());
        inquiry.setMessage(request.message());
        inquiries.save(inquiry);
        return Map.of("message", "Thanks! We received your message and will reply within one business day.");
    }
}
