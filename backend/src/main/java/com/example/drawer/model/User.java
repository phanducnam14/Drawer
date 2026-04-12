package com.example.drawer.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private String id;
    
    private String email;
    private String username;
    private String password;
    private LocalDate dateOfBirth;
    private long createdAt;

    public User(String email, String username, String password, LocalDate dateOfBirth) {
        this.email = email;
        this.username = username;
        this.password = password;
        this.dateOfBirth = dateOfBirth;
        this.createdAt = System.currentTimeMillis();
    }
}
