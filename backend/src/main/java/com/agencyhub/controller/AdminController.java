package com.agencyhub.controller;

import com.agencyhub.model.*;
import com.agencyhub.repository.*;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.function.BiConsumer;

/**
 * CRUD endpoints for the admin panel. All routes here require a valid
 * JWT (see SecurityConfig) issued via POST /api/auth/login.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ServiceItemRepository services;
    private final ProjectRepository projects;
    private final TestimonialRepository testimonials;
    private final TeamMemberRepository team;
    private final ContactInquiryRepository inquiries;
    private final SiteSettingRepository settings;

    public AdminController(ServiceItemRepository services, ProjectRepository projects,
                           TestimonialRepository testimonials, TeamMemberRepository team,
                           ContactInquiryRepository inquiries, SiteSettingRepository settings) {
        this.services = services;
        this.projects = projects;
        this.testimonials = testimonials;
        this.team = team;
        this.inquiries = inquiries;
        this.settings = settings;
    }

    private static final Sort BY_ORDER = Sort.by("displayOrder").ascending();

    // ---------- Dashboard ----------
    @GetMapping("/stats")
    public Map<String, Long> stats() {
        long unresolved = inquiries.findAll().stream()
                .filter(i -> !Boolean.TRUE.equals(i.getResolved())).count();
        return Map.of(
                "services", services.count(),
                "projects", projects.count(),
                "testimonials", testimonials.count(),
                "teamMembers", team.count(),
                "inquiries", inquiries.count(),
                "unresolvedInquiries", unresolved
        );
    }

    // ---------- Services ----------
    @GetMapping("/services")
    public List<ServiceItem> listServices() { return services.findAll(BY_ORDER); }

    @PostMapping("/services")
    public ServiceItem createService(@RequestBody ServiceItem body) {
        body.setId(null);
        return services.save(body);
    }

    @PutMapping("/services/{id}")
    public ResponseEntity<ServiceItem> updateService(@PathVariable Long id, @RequestBody ServiceItem body) {
        return update(services.findById(id), body, (e, b) -> {
            e.setTitle(b.getTitle()); e.setDescription(b.getDescription());
            e.setIcon(b.getIcon()); e.setPriceLabel(b.getPriceLabel());
            e.setDisplayOrder(b.getDisplayOrder()); e.setActive(b.getActive());
        }, services::save);
    }

    @DeleteMapping("/services/{id}")
    public ResponseEntity<Void> deleteService(@PathVariable Long id) {
        services.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---------- Projects ----------
    @GetMapping("/projects")
    public List<Project> listProjects() { return projects.findAll(BY_ORDER); }

    @PostMapping("/projects")
    public Project createProject(@RequestBody Project body) {
        body.setId(null);
        return projects.save(body);
    }

    @PutMapping("/projects/{id}")
    public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project body) {
        return update(projects.findById(id), body, (e, b) -> {
            e.setTitle(b.getTitle()); e.setCategory(b.getCategory());
            e.setDescription(b.getDescription()); e.setImageUrl(b.getImageUrl());
            e.setClientName(b.getClientName()); e.setProjectUrl(b.getProjectUrl());
            e.setFeatured(b.getFeatured()); e.setDisplayOrder(b.getDisplayOrder());
        }, projects::save);
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projects.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---------- Testimonials ----------
    @GetMapping("/testimonials")
    public List<Testimonial> listTestimonials() { return testimonials.findAll(BY_ORDER); }

    @PostMapping("/testimonials")
    public Testimonial createTestimonial(@RequestBody Testimonial body) {
        body.setId(null);
        return testimonials.save(body);
    }

    @PutMapping("/testimonials/{id}")
    public ResponseEntity<Testimonial> updateTestimonial(@PathVariable Long id, @RequestBody Testimonial body) {
        return update(testimonials.findById(id), body, (e, b) -> {
            e.setAuthorName(b.getAuthorName()); e.setAuthorRole(b.getAuthorRole());
            e.setCompany(b.getCompany()); e.setQuote(b.getQuote());
            e.setRating(b.getRating()); e.setDisplayOrder(b.getDisplayOrder());
            e.setActive(b.getActive());
        }, testimonials::save);
    }

    @DeleteMapping("/testimonials/{id}")
    public ResponseEntity<Void> deleteTestimonial(@PathVariable Long id) {
        testimonials.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---------- Team ----------
    @GetMapping("/team")
    public List<TeamMember> listTeam() { return team.findAll(BY_ORDER); }

    @PostMapping("/team")
    public TeamMember createTeamMember(@RequestBody TeamMember body) {
        body.setId(null);
        return team.save(body);
    }

    @PutMapping("/team/{id}")
    public ResponseEntity<TeamMember> updateTeamMember(@PathVariable Long id, @RequestBody TeamMember body) {
        return update(team.findById(id), body, (e, b) -> {
            e.setName(b.getName()); e.setRole(b.getRole());
            e.setBio(b.getBio()); e.setImageUrl(b.getImageUrl());
            e.setDisplayOrder(b.getDisplayOrder());
        }, team::save);
    }

    @DeleteMapping("/team/{id}")
    public ResponseEntity<Void> deleteTeamMember(@PathVariable Long id) {
        team.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---------- Inquiries ----------
    @GetMapping("/inquiries")
    public List<ContactInquiry> listInquiries() {
        return inquiries.findAll(Sort.by("createdAt").descending());
    }

    @PatchMapping("/inquiries/{id}/resolve")
    public ResponseEntity<ContactInquiry> toggleResolved(@PathVariable Long id) {
        return inquiries.findById(id).map(i -> {
            i.setResolved(!Boolean.TRUE.equals(i.getResolved()));
            return ResponseEntity.ok(inquiries.save(i));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/inquiries/{id}")
    public ResponseEntity<Void> deleteInquiry(@PathVariable Long id) {
        inquiries.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---------- Settings ----------
    @GetMapping("/settings")
    public List<SiteSetting> listSettings() { return settings.findAll(); }

    @PutMapping("/settings")
    public List<SiteSetting> saveSettings(@RequestBody Map<String, String> body) {
        body.forEach((key, value) -> {
            SiteSetting setting = settings.findBySettingKey(key)
                    .orElseGet(() -> new SiteSetting(key, value));
            setting.setSettingValue(value);
            settings.save(setting);
        });
        return settings.findAll();
    }

    // ---------- helper ----------
    private <T> ResponseEntity<T> update(java.util.Optional<T> existing, T body,
                                         BiConsumer<T, T> copier,
                                         java.util.function.UnaryOperator<T> saver) {
        return existing.map(e -> {
            copier.accept(e, body);
            return ResponseEntity.ok(saver.apply(e));
        }).orElse(ResponseEntity.notFound().build());
    }
}
