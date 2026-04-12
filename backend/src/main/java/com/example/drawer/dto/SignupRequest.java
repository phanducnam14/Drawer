package com.example.drawer.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SignupRequest {
    private String email;
    private String username;
    private String password;
    private String confirmPassword;
    private LocalDate dateOfBirth;
}
