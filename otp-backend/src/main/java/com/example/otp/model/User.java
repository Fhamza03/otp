package com.example.otp.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "utilisateur")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;
    private String nom;
    private String prenom;
    private String email;
    private String password;
    private String username;
    private String otp;
    private String phoneNumber;
}
