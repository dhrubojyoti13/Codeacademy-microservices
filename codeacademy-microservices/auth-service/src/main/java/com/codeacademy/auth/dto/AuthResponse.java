package com.codeacademy.auth.dto;

import com.codeacademy.auth.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private UUID userId;
    private String fullName;
    private String email;
    private Role role;
}
