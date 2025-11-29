package com.example.otp.service;

import com.example.otp.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.otp.repository.UserRepo;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class UserService {
    @Autowired
    private UserRepo userRepo;

    public Optional<User> getUserById(Long userId){
        try {
            return userRepo.findById(userId);
        }catch (Exception e){
            throw new RuntimeException(e.getMessage());
        }
    }

    public List<User> getAllUsers(){
        try {
            return userRepo.findAll();
        }catch (Exception e){
            throw new RuntimeException(e.getMessage());
        }
    }

    public User createUser(User user){
        try {
            return userRepo.save(user);
        }catch (Exception e){
            throw new RuntimeException(e.getMessage());
        }
    }

    public User updateUser(User user){
        try {
            return userRepo.save(user);
        }catch (Exception e){
            throw new RuntimeException(e.getMessage());
        }
    }

    public String deleteUserById(Long userId){
        try {
            userRepo.deleteById(userId);
            return "User deleted successfully !!";
        }catch (Exception e){
            throw new RuntimeException(e.getMessage());
        }
    }

    public Optional<User> loginAndGenerateOtp(String email, String password) {
        Optional<User> optionalUser = userRepo.findByEmailAndPassword(email, password);
        if(optionalUser.isPresent()) {
            User user = optionalUser.get();
            String otp = generateOtp();
            user.setOtp(otp);
            userRepo.save(user);
            return Optional.of(user);
        }
        return Optional.empty();
    }

    private String generateOtp() {
        Random random = new Random();
        int otp = 100000 + random.nextInt(900000);
        return String.valueOf(otp);
    }

    public boolean verifyOtp(String email, String otp) {
        Optional<User> optionalUser = userRepo.findByEmail(email);
        if(optionalUser.isPresent()) {
            User user = optionalUser.get();
            return otp.equals(user.getOtp());
        }
        return false;
    }
}
