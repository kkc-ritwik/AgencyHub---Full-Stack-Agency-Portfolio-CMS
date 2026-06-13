package com.agencyhub.controller;

import com.agencyhub.config.JwtUtil;
import com.agencyhub.dto.ChangePasswordRequest;
import com.agencyhub.dto.LoginRequest;
import com.agencyhub.dto.LoginResponse;
import com.agencyhub.model.AdminUser;
import com.agencyhub.repository.AdminUserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AdminUserRepository users;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthController(AdminUserRepository users, PasswordEncoder encoder, JwtUtil jwtUtil) {
        this.users = users;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        return users.findByUsername(request.username())
                .filter(u -> encoder.matches(request.password(), u.getPasswordHash()))
                .<ResponseEntity<?>>map(u -> ResponseEntity.ok(
                        new LoginResponse(jwtUtil.generateToken(u.getUsername()), u.getUsername())))
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("error", "Invalid username or password")));
    }

    @GetMapping("/me")
    public Map<String, String> me(Authentication auth) {
        return Map.of("username", auth.getName());
    }

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(Authentication auth,
                                            @Valid @RequestBody ChangePasswordRequest request) {
        AdminUser user = users.findByUsername(auth.getName()).orElseThrow();
        if (!encoder.matches(request.currentPassword(), user.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Current password is incorrect"));
        }
        user.setPasswordHash(encoder.encode(request.newPassword()));
        users.save(user);
        return ResponseEntity.ok(Map.of("message", "Password updated"));
    }
}
