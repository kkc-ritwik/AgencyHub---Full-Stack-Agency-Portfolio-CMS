package com.agencyhub.config;

import com.agencyhub.model.*;
import com.agencyhub.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Map;

/**
 * Seeds the database with an admin user, default site settings and
 * sample content on first run. Safe to run repeatedly: it only inserts
 * when tables are empty.
 */
@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(AdminUserRepository users,
                           ServiceItemRepository services,
                           ProjectRepository projects,
                           TestimonialRepository testimonials,
                           TeamMemberRepository team,
                           SiteSettingRepository settings,
                           PasswordEncoder encoder) {
        return args -> {
            if (users.count() == 0) {
                // Default credentials: admin / admin123  → CHANGE AFTER FIRST LOGIN
                users.save(new AdminUser("admin", encoder.encode("admin123")));
            }

            if (settings.count() == 0) {
                Map.of(
                    "siteName", "AgencyHub",
                    "tagline", "We build digital products that move businesses forward",
                    "aboutText", "AgencyHub is a full-service digital studio. We design, build and ship websites, web apps and brand systems for ambitious companies.",
                    "email", "hello@agencyhub.in",
                    "phone", "+91 98765 43210",
                    "address", "Patna, Bihar, India",
                    "instagram", "https://instagram.com/agencyhub",
                    "linkedin", "https://linkedin.com/company/agencyhub",
                    "heroHeadline", "Digital products, designed and shipped.",
                    "heroSub", "Strategy, design and engineering under one roof — from first sketch to production deploy."
                ).forEach((k, v) -> settings.save(new SiteSetting(k, v)));
            }

            if (services.count() == 0) {
                String[][] rows = {
                    {"Web Development", "Fast, secure, SEO-ready websites and web apps built on modern stacks.", "🧩", "Starting at ₹40,000", "1"},
                    {"UI/UX Design", "Research-driven interfaces, design systems and prototypes that convert.", "🎨", "Starting at ₹25,000", "2"},
                    {"E-commerce", "Storefronts with payments, inventory and GST-compliant invoicing built in.", "🛒", "Starting at ₹60,000", "3"},
                    {"Branding", "Logos, identity systems and brand guidelines that make you memorable.", "✦", "Starting at ₹20,000", "4"},
                    {"SEO & Marketing", "Technical SEO, content strategy and campaigns that bring qualified traffic.", "📈", "From ₹15,000/mo", "5"},
                    {"Maintenance & Support", "Monitoring, updates and a real human on call when something breaks.", "🛠", "From ₹8,000/mo", "6"},
                };
                for (String[] r : rows) {
                    ServiceItem s = new ServiceItem();
                    s.setTitle(r[0]); s.setDescription(r[1]); s.setIcon(r[2]);
                    s.setPriceLabel(r[3]); s.setDisplayOrder(Integer.parseInt(r[4]));
                    services.save(s);
                }
            }

            if (projects.count() == 0) {
                String[][] rows = {
                    {"Lakshmi Textiles — B2B Portal", "Web App", "Order management and dealer portal for a 40-year-old textile house.", "https://images.unsplash.com/photo-1558655146-d09347e92766?w=900", "Lakshmi Textiles"},
                    {"Cafe Aroma — Online Ordering", "E-commerce", "Menu, ordering and UPI payments for a three-outlet cafe chain.", "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900", "Cafe Aroma"},
                    {"FinTrack — SaaS Dashboard", "Product", "Expense analytics dashboard with role-based access for finance teams.", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900", "FinTrack"},
                };
                int order = 1;
                for (String[] r : rows) {
                    Project p = new Project();
                    p.setTitle(r[0]); p.setCategory(r[1]); p.setDescription(r[2]);
                    p.setImageUrl(r[3]); p.setClientName(r[4]);
                    p.setFeatured(true); p.setDisplayOrder(order++);
                    projects.save(p);
                }
            }

            if (testimonials.count() == 0) {
                String[][] rows = {
                    {"Priya Sharma", "Founder", "Cafe Aroma", "They delivered our ordering site in three weeks and sales from online orders now cover a third of revenue."},
                    {"Rohit Verma", "Director", "Lakshmi Textiles", "Professional, responsive and they actually understood our dealers' workflow before writing a line of code."},
                    {"Anita Desai", "CFO", "FinTrack", "The dashboard they built replaced four spreadsheets. Our month-end close went from five days to one."},
                };
                int order = 1;
                for (String[] r : rows) {
                    Testimonial t = new Testimonial();
                    t.setAuthorName(r[0]); t.setAuthorRole(r[1]);
                    t.setCompany(r[2]); t.setQuote(r[3]);
                    t.setDisplayOrder(order++);
                    testimonials.save(t);
                }
            }

            if (team.count() == 0) {
                String[][] rows = {
                    {"Ritwik Raj", "Founder & Lead Engineer", "Full-stack developer specialising in Java/Spring Boot microservices and React."},
                    {"Sneha Kumari", "Design Lead", "Product designer focused on conversion-driven interfaces and design systems."},
                    {"Aman Gupta", "Project Manager", "Keeps timelines honest and clients in the loop, from kickoff to handover."},
                };
                int order = 1;
                for (String[] r : rows) {
                    TeamMember m = new TeamMember();
                    m.setName(r[0]); m.setRole(r[1]); m.setBio(r[2]);
                    m.setDisplayOrder(order++);
                    team.save(m);
                }
            }
        };
    }
}
