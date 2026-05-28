package com.nba.hoopstats.repo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.nba.hoopstats.entity.FantasyTeam;

import java.util.Optional;

public interface FantasyRepo extends JpaRepository<FantasyTeam, Integer> {

    // Eagerly fetch players in the same query to avoid lazy-load empty collection issues
    @Query("SELECT t FROM FantasyTeam t LEFT JOIN FETCH t.players WHERE t.owner.userId = :userId")
    Optional<FantasyTeam> findByOwnerIdWithPlayers(@Param("userId") Long userId);
}
