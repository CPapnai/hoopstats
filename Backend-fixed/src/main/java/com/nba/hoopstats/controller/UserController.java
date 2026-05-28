package com.nba.hoopstats.controller;

import org.springframework.web.bind.annotation.RestController;
import com.nba.hoopstats.entity.User;
import com.nba.hoopstats.security.JWTUtil;
import com.nba.hoopstats.service.UserService;
import com.nba.hoopstats.service.UserServiceImpl;

import java.util.Map;
import java.util.HashMap;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/v1/user")
@CrossOrigin(origins = "http://localhost:8081")
public class UserController {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final JWTUtil jwtUtil;
    private final UserServiceImpl userServiceImpl;

    public UserController(UserService userService, PasswordEncoder passwordEncoder, JWTUtil jwtUtil, UserServiceImpl userServiceImpl) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.userServiceImpl = userServiceImpl;
    }

@PostMapping("/register")
public ResponseEntity<?> registerUser(@RequestBody Map<String, String> payload) {
    try {
        String username = payload.get("username");
        String plainPassword = payload.get("password"); // send password from frontend

        User user = new User();
        user.setUsername(username);
        user.setPwd(passwordEncoder.encode(plainPassword));
        user.setAuth_role("ROLE_USER");
        user.setEnabled(true);

        userService.saveUser(user);
        return ResponseEntity.ok(Map.of("message", "Registered successfully"));
    } catch (Exception e) {
        return ResponseEntity.status(400).body(Map.of("error", "Registration failed."));
    }
}

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        try {
            UserDetails userDetails = userServiceImpl.loadUserByUsername(username);
            
            if (passwordEncoder.matches(password, userDetails.getPassword())) { 
                String jwtToken = jwtUtil.generateToken(userDetails.getUsername());
                
                User fullUser = userService.findByUser(username); 
                Long userId = (fullUser != null) ? fullUser.getUserId() : null;

                Map<String, Object> responseBody = new HashMap<>();
                responseBody.put("token", jwtToken);
                responseBody.put("username", userDetails.getUsername());
                responseBody.put("userId", userId);

                return ResponseEntity.ok(responseBody);
            } else {
                return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials entered."));
            }
        } catch (UsernameNotFoundException e) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials entered."));
        }
    }
}