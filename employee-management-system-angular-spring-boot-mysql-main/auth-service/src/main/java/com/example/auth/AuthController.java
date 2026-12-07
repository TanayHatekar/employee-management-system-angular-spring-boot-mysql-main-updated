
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

    private static final Pattern EMAIL =
            Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final UserAccountRepository users;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    public AuthController(
            UserAccountRepository users,
            JwtService jwtService) {
        this.users = users;
        this.jwtService = jwtService;
    }

    public record RegisterRequest(
            String fullName,
            String email,
            String password
    ) {}

    public record LoginRequest(
            String email,
            String password
    ) {}

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegisterRequest request) {

        if (request == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid registration details."));
        }

        String name = request.fullName() == null
                ? "" : request.fullName().trim();

        String email = normalize(request.email());

        String password = request.password() == null
                ? "" : request.password();

        if (name.length() < 2 ||
                name.length() > 120 ||
                !EMAIL.matcher(email).matches() ||
                password.length() < 8 ||
                password.length() > 72) {

            return ResponseEntity.badRequest().body(
                    Map.of("message",
                            "Enter a valid name and email and a password of 8 to 72 characters.")
            );
        }

        if (users.existsByEmail(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message",
                            "An account with this email already exists."));
        }

        UserAccount user = new UserAccount(
                name,
                email,
                encoder.encode(password)
        );

        users.save(user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Account created."));
    }

    @PostMapping("/login/admin")
    public ResponseEntity<?> adminLogin(
            @RequestBody LoginRequest request) {
        return authenticate(request, "ADMIN");
    }

    @PostMapping("/login/employee")
    public ResponseEntity<?> employeeLogin(
            @RequestBody LoginRequest request) {
        return authenticate(request, "EMPLOYEE");
    }

    private ResponseEntity<?> authenticate(
            LoginRequest request,
            String expectedRole) {

        if (request == null ||
                request.email() == null ||
                request.password() == null) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid login details."));
        }

        String email = normalize(request.email());

        UserAccount user =
                users.findByEmail(email).orElse(null);

        if (user == null ||
                !encoder.matches(
                        request.password(),
                        user.getPasswordHash())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid email or password."));
        }

        String actualRole = user.getRole() == null
                ? "EMPLOYEE" : user.getRole();

        if (!expectedRole.equals(actualRole)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of(
                            "message",
                            "You are not authorized to use this login."
                    ));
        }

        String token = jwtService.generateToken(
                user.getId(),
                user.getEmail(),
                actualRole
        );

        return ResponseEntity.ok(
                Map.of(
                        "message", "Signed in successfully.",
                        "token", token,
                        "user", Map.of(
                                "id", user.getId(),
                                "fullName", user.getFullName(),
                                "email", user.getEmail(),
                                "role", actualRole
                        )
                )
        );
    }

    private String normalize(String email) {
        return email == null
                ? "" : email.trim().toLowerCase();
    }
}
