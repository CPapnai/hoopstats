package com.nba.hoopstats.repo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nba.hoopstats.entity.User;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {

    User findByUsername(String username);
}