package com.example.drawer.service;

import com.example.drawer.dto.AuthResponse;
import com.example.drawer.dto.LoginRequest;
import com.example.drawer.dto.SignupRequest;
import com.example.drawer.model.User;
import com.example.drawer.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthResponse signup(SignupRequest request) {
        // Validate inputs
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return new AuthResponse(false, "Mật khẩu không khớp", null, null, null);
        }

        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(false, "Email đã tồn tại", null, null, null);
        }

        // Check if username already exists
        if (userRepository.existsByUsername(request.getUsername())) {
            return new AuthResponse(false, "Tên người dùng đã tồn tại", null, null, null);
        }

        try {
            // Create new user
            String hashedPassword = passwordEncoder.encode(request.getPassword());
            User user = new User(
                request.getEmail(),
                request.getUsername(),
                hashedPassword,
                request.getDateOfBirth()
            );

            User savedUser = userRepository.save(user);
            return new AuthResponse(
                true,
                "Đăng ký thành công",
                savedUser.getId(),
                savedUser.getEmail(),
                savedUser.getUsername()
            );
        } catch (Exception e) {
            return new AuthResponse(false, "Lỗi đăng ký: " + e.getMessage(), null, null, null);
        }
    }

    public AuthResponse login(LoginRequest request) {
        try {
            Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
            
            if (userOpt.isEmpty()) {
                return new AuthResponse(false, "Email hoặc mật khẩu không chính xác", null, null, null);
            }

            User user = userOpt.get();
            
            // Verify password
            if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                return new AuthResponse(false, "Email hoặc mật khẩu không chính xác", null, null, null);
            }

            return new AuthResponse(
                true,
                "Đăng nhập thành công",
                user.getId(),
                user.getEmail(),
                user.getUsername()
            );
        } catch (Exception e) {
            return new AuthResponse(false, "Lỗi đăng nhập: " + e.getMessage(), null, null, null);
        }
    }
}
