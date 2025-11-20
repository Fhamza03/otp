package com.example.otp.service;

import com.example.otp.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.otp.repository.UserRepo;

import java.util.List;
import java.util.Optional;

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
}
