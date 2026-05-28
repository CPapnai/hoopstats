package com.nba.hoopstats.service;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import com.nba.hoopstats.entity.User;
import com.nba.hoopstats.entity.FantasyTeam;
import com.nba.hoopstats.entity.Player;
import com.nba.hoopstats.repo.FantasyRepo;
import com.nba.hoopstats.repo.NBARepo;
import com.nba.hoopstats.repo.UserRepo;

@Service
@Transactional
public class FantasyService {

    private final FantasyRepo fantasyRepo;
    private final UserRepo userRepo;
    private final NBARepo nbaRepo;

    public FantasyService(FantasyRepo fantasyRepo, UserRepo userRepo, NBARepo nbaRepo) {
        this.fantasyRepo = fantasyRepo;
        this.userRepo = userRepo;
        this.nbaRepo = nbaRepo;
    }

    public FantasyTeam getTeamByUserId(Long userId) {
        return fantasyRepo.findByOwnerIdWithPlayers(userId)
        .orElseThrow(() -> new RuntimeException("No team found"));
    }
    
    public FantasyTeam addPlayerToTeam(Long userId, String player) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        // Always load team with players eagerly via fetch query
        FantasyTeam team = fantasyRepo.findByOwnerIdWithPlayers(userId)
                .orElse(null);

        // If no team exists yet, create and persist it
        if (team == null) {
            team = new FantasyTeam();
            team.setTeamName(user.getUsername() + "'s Fantasy Team");
            team.setOwner(user);
            team = fantasyRepo.save(team);
            user.setFantasyTeam(team);
            userRepo.save(user);
        }

        Player pl = nbaRepo.findByPlayer(player)
                .orElseThrow(() -> new RuntimeException("Player not found"));

        // team size check
        if (team.getPlayers().size() >= 5) {
            throw new RuntimeException("Your fantasy team is full! Remove someone first");
        }

        // don't add the same player twice
        boolean alreadyOnTeam = team.getPlayers().stream()
                .anyMatch(p -> p.getPlayerId().equals(pl.getPlayerId()));
        if (alreadyOnTeam) {
            throw new RuntimeException("Player is already in your team");
        }

        team.getPlayers().add(pl);
        return fantasyRepo.saveAndFlush(team);
    }

    public FantasyTeam removePlayerFromTeam(Long userId, Long playerId) {
        // Load team with players eagerly via fetch query
        FantasyTeam team = fantasyRepo.findByOwnerIdWithPlayers(userId)
                .orElseThrow(() -> new RuntimeException("No team found to remove players from"));

        boolean removed = team.getPlayers().removeIf(p -> p.getPlayer().equals(playerId));

        if (!removed) {
            throw new RuntimeException("Player not found in your team");
        }

        return fantasyRepo.saveAndFlush(team);
    }
}
