package com.example.otp.controller;

import com.example.otp.dto.LoginRequest;
import com.example.otp.dto.OtpRequest;
import com.example.otp.model.User;
import com.example.otp.service.SmsService;
import com.example.otp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private SmsService smsService;

    @PostMapping("/login-otp")
    public ResponseEntity<?> loginOtp(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userService.loginAndGenerateOtp(request.getEmail(), request.getPassword());
        if(userOpt.isPresent()) {
            User user = userOpt.get();
            smsService.sendOtp(user.getPhoneNumber(), user.getOtp());
            return ResponseEntity.ok("OTP envoyé au numéro enregistré.");
        } else {
            return ResponseEntity.status(401).body("Email ou mot de passe incorrect");
        }
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody OtpRequest request) {
        boolean valid = userService.verifyOtp(request.getEmail(), request.getOtp());
        if(valid) {
            return ResponseEntity.ok("OTP correct, authentification réussie !");
        } else {
            return ResponseEntity.status(401).body("OTP incorrect !");
        }
    }


    @GetMapping("/getAll")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<User> getUserById(@PathVariable("id") Long id) {
        Optional<User> user = userService.getUserById(id);
        return user.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/create")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User createdUser = userService.createUser(user);
        return ResponseEntity.ok(createdUser);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<User> updateUser(@PathVariable("id") Long id, @RequestBody User userDetails) {
        Optional<User> optionalUser = userService.getUserById(id);
        if (!optionalUser.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        User userToUpdate = optionalUser.get();
        userToUpdate.setNom(userDetails.getNom());
        userToUpdate.setPrenom(userDetails.getPrenom());
        userToUpdate.setEmail(userDetails.getEmail());
        userToUpdate.setPassword(userDetails.getPassword());
        userToUpdate.setUsername(userDetails.getUsername());
        userToUpdate.setOtp(userDetails.getOtp());
        userToUpdate.setPhoneNumber(userDetails.getPhoneNumber());

        User updatedUser = userService.updateUser(userToUpdate);
        return ResponseEntity.ok(updatedUser);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable("id") Long id) {
        try {
            String message = userService.deleteUserById(id);
            return ResponseEntity.ok(message);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
