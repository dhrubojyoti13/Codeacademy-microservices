package com.codeacademy.auth.config;

import com.codeacademy.auth.entity.Role;
import com.codeacademy.auth.entity.User;
import com.codeacademy.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class AdminDataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@codeacademy.com")) {
            userRepository.save(User.builder()
                    .fullName("CodeAcademy Admin")
                    .email("admin@codeacademy.com")
                    .mobileNumber("9999999999")
                    .passwordHash(passwordEncoder.encode("Admin@1234"))
                    .dateOfBirth(LocalDate.of(1995, 1, 1))
                    .address("CodeAcademy HQ")
                    .role(Role.ADMIN)
                    .build());
        }
    }
}
