package com.example.otp;

import com.example.otp.controller.UserController;
import com.example.otp.model.User;
import com.example.otp.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.ResponseEntity;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

class UserControllerTest {

    @Mock
    private UserService userService;

    @InjectMocks
    private UserController userController;

    private User user1;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        user1 = new User();
        user1.setUserId(1L);
        user1.setNom("Fellah");
        user1.setPrenom("Hamza");
        user1.setEmail("hamza@gmail.com");
        user1.setUsername("hamza123");
        user1.setPassword("hamza");
        user1.setPhoneNumber("0754840758");
    }

    @Test
    void testGetAllUsers() {
        when(userService.getAllUsers()).thenReturn(Arrays.asList(user1));
        ResponseEntity<List<User>> response = userController.getAllUsers();
        assertEquals(1, response.getBody().size());
        verify(userService, times(1)).getAllUsers();
    }

    @Test
    void testGetUserByIdFound() {
        when(userService.getUserById(1L)).thenReturn(Optional.of(user1));
        ResponseEntity<User> response = userController.getUserById(1L);
        assertEquals("Hamza", response.getBody().getPrenom());
    }

    @Test
    void testGetUserByIdNotFound() {
        when(userService.getUserById(2L)).thenReturn(Optional.empty());
        ResponseEntity<User> response = userController.getUserById(2L);
        assertEquals(404, response.getStatusCodeValue());
    }
}
