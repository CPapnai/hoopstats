package com.nba.hoopstats.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nba.hoopstats.entity.Player;

@Repository    //All CRUD operations
public interface NBARepo extends JpaRepository<Player, Long> {      // <Entity, Datatype of Primary Key>

    void deleteByPlayer(String player);   //D

    Optional<Player> findByPlayer(String player);   //(optional means if player exists, only then fetch)


}
