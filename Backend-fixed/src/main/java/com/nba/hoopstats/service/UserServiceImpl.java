package com.nba.hoopstats.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.nba.hoopstats.entity.User;
import com.nba.hoopstats.repo.UserRepo;

@Service
public class UserServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepo uRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException{

        User user = uRepo.findByUsername(username);

        if(user != null){
            return org.springframework.security.core.userdetails.User.builder().
            username(user.getUsername()). 
            password(user.getPwd()).
            authorities(user.getAuth_role()).
            disabled(!user.getEnabled()).
            build();
        }

        throw new UsernameNotFoundException("User " + username + " not found");
        
    }
}