package com.nba.hoopstats.service;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import com.nba.hoopstats.entity.User;
import com.nba.hoopstats.repo.UserRepo;

@Service
public class UserService {
    private UserRepo userRepo;

    public UserService(UserRepo userRepo){
        this.userRepo = userRepo;
    }

    public User findByUser(String username){
        return userRepo.findByUsername(username);
    }

    @Transactional
    public void saveUser(User user) {
    userRepo.saveAndFlush(user);
        
    System.out.println("Saved Successfully!");
    
}
}