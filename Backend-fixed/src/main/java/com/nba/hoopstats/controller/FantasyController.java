package com.nba.hoopstats.controller;

import com.nba.hoopstats.entity.FantasyTeam;
import com.nba.hoopstats.entity.Player;
import com.nba.hoopstats.repo.FantasyRepo;
import com.nba.hoopstats.service.FantasyService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/fantasy")
@CrossOrigin(origins = "http://localhost:8081")
public class FantasyController {

    private final FantasyService fantasyService;
    private final FantasyRepo fantasyRepo;

    public FantasyController(FantasyService fantasyService, FantasyRepo fantasyRepo) {
        this.fantasyService = fantasyService;
        this.fantasyRepo = fantasyRepo;
    }

    // Add player using User context
    @PostMapping("/{userId}/add/{player:.+}")
    public ResponseEntity<?> addPlayer(
            @PathVariable("userId") Long userId, 
            @PathVariable("player") String player) {
        try {
            FantasyTeam updatedTeam = fantasyService.addPlayerToTeam(userId, player);
            return ResponseEntity.ok(updatedTeam);
        } catch (RuntimeException e) {
            // Returns the "Team is full" or "Player already exists" message to the frontend
            e.printStackTrace();
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    //Get team
    @GetMapping("/{userId}")
    public ResponseEntity<?> getTeam(@PathVariable Long userId) {
        try {
            FantasyTeam team = fantasyService.getTeamByUserId(userId);
            return ResponseEntity.ok(team);
        } catch (RuntimeException e) {
            return ResponseEntity.ok(Map.of("players", List.of())); // empty team is fine
        }
    }

    // Remove player using User context
    @DeleteMapping("/{userId}/remove/{playerId}")
    private FantasyTeam removePlayerFromTeam(@PathVariable Long userId, @PathVariable Long playerId) {
        
    // 1. Debug log: Print the ID being searched
    System.out.println("DEBUG: Searching for team for userId: " + userId);
   
    FantasyTeam team = fantasyRepo.findByOwnerIdWithPlayers(userId)
        .orElseThrow(() -> {
            System.out.println("DEBUG: Team NOT found for userId: " + userId);
            return new RuntimeException("Team not found for user: " + userId);
        });

    System.out.println("DEBUG: Team found, ID: " + team.getFantasyId());

    List<Player> players = new ArrayList<>(team.getPlayers());
    boolean removed = players.removeIf(p -> p.getPlayerId() != null && p.getPlayerId().equals(playerId));

    if (!removed) {
        throw new RuntimeException("Player " + playerId + " not found in your team");
    }

    team.setPlayers(players);
    return fantasyRepo.save(team);
}
}
