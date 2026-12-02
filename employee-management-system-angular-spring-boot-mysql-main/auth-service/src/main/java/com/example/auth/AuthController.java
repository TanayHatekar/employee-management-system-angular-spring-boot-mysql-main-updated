package com.example.auth;

import java.util.Map;
import java.util.regex.Pattern;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Pattern EMAIL = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    private final UserAccountRepository users;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    public AuthController(UserAccountRepository users) { this.users = users; }

    public record RegisterRequest(String fullName, String email, String password) { }
    public record LoginRequest(String email, String password) { }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        String name = request.fullName() == null ? "" : request.fullName().trim();
        String email = normalize(request.email());
        String password = request.password() == null ? "" : request.password();
        if (name.length() < 2 || name.length() > 120 || !EMAIL.matcher(email).matches() || password.length() < 8 || password.length() > 72)
            return ResponseEntity.badRequest().body(Map.of("message", "Enter a valid name and email and a password of 8 to 72 characters."));
        if (users.existsByEmail(email)) return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "An account with this email already exists."));
        users.save(new UserAccount(name, email, encoder.encode(password)));
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Account created."));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String email = normalize(request.email());
        UserAccount user = users.findByEmail(email).orElse(null);
        if (user == null || request.password() == null || !encoder.matches(request.password(), user.getPasswordHash()))
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Invalid email or password."));
        return ResponseEntity.ok(Map.of("message", "Signed in.", "user", Map.of("id", user.getId(), "fullName", user.getFullName(), "email", user.getEmail())));
    }

    private String normalize(String email) { return email == null ? "" : email.trim().toLowerCase(); }
}
