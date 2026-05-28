package com.nba.hoopstats.service;

import java.util.*;
import java.util.stream.Collectors;

import org.springframework.data.domain.Sort;
//import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
//import org.springframework.web.bind.annotation.GetMapping;

import com.nba.hoopstats.entity.Player;
import com.nba.hoopstats.repo.NBARepo;

import jakarta.transaction.Transactional;

@Component    //spring will create instance of the class by itself
public class NBAService {

    private final NBARepo repo;

    //@Autowired   (not needed when only one constructor, if we had 2 nbaservice, we would have put autowired in required constructor)
    public NBAService(NBARepo repo){
        this.repo = repo;
    }

    //CREATE OPERATION
    public Player addPlayer(Player player){
        repo.save(player);
        return player;
    }

    //READ OPERATIONS
    public List<Player> getPlayers(){
        return repo.findAll(); 
    }
    
    public List<Player> findByPlayer(String player){
        return repo.findAll().stream().
        filter(pname -> pname.getPlayer().toLowerCase().contains(player.toLowerCase())).   //contains is better for a search bar 
        collect(Collectors.toList());
    }

    public List<Player> findByTeam(String team){
        return repo.findAll().stream().
        filter(pteam -> pteam.getTeam().toLowerCase().contains(team.toLowerCase())).   
        collect(Collectors.toList());
    }
    public List<Player> findByNameTeam(String player, String team){
        return repo.findAll().stream().
        filter(ptext -> ptext.getPlayer().toLowerCase().contains(player.toLowerCase()) && 
        ptext.getTeam().toLowerCase().contains((team.toLowerCase()))).
        collect(Collectors.toList());

    }

    public List<Player> sortPlayers(String attribute){            //gives an attribute to sort by
        return repo.findAll(Sort.by(Sort.Direction.DESC, attribute));
    }
    //UPDATE OPERATION
    public Player updateOptional(Player updPlayer){
        Optional<Player> existingOptional = repo.findByPlayer(updPlayer.getPlayer());

        if(existingOptional.isPresent()){
            Player playerToUpdate = existingOptional.get();
            playerToUpdate.setPlayer(updPlayer.getPlayer());
            playerToUpdate.setAge(updPlayer.getAge());
            playerToUpdate.setTeam(updPlayer.getTeam());
            playerToUpdate.setPos(updPlayer.getPos());
            playerToUpdate.setG(updPlayer.getG());
            playerToUpdate.setGs(updPlayer.getGs());
            playerToUpdate.setMp(updPlayer.getMp());
            playerToUpdate.setFg(updPlayer.getFg());
            playerToUpdate.setFga(updPlayer.getFga());
            playerToUpdate.setFg_Pct(updPlayer.getFg_Pct());
            playerToUpdate.setFg3(updPlayer.getFg3());
            playerToUpdate.setFg3a(updPlayer.getFg3a());
            playerToUpdate.setFg3_Pct(updPlayer.getFg3_Pct());
            playerToUpdate.setFg2a(updPlayer.getFg2a());
            playerToUpdate.setFg2(updPlayer.getFg2());
            playerToUpdate.setEfg_Pct(updPlayer.getEfg_Pct());
            playerToUpdate.setFg2_Pct(updPlayer.getFg2_Pct());
            playerToUpdate.setFta(updPlayer.getFta());
            playerToUpdate.setFt(updPlayer.getFt());
            playerToUpdate.setFt_Pct(updPlayer.getFt_Pct());
            playerToUpdate.setTrb(updPlayer.getTrb());
            playerToUpdate.setStl(updPlayer.getStl());
            playerToUpdate.setAst(updPlayer.getAst());
            playerToUpdate.setTov(updPlayer.getTov());
            playerToUpdate.setBlk(updPlayer.getBlk());
            playerToUpdate.setPts(updPlayer.getPts());
            playerToUpdate.setTrp_Dbl(updPlayer.getTrp_Dbl());

            return repo.save(playerToUpdate);      

        }
            return null;
    }

    //DELETE OPERATION
    @Transactional   //Makes db process a transaction, either entire process succeeds or entire fails, no intermediate
    public void deleteByPlayer(String player){
            repo.deleteByPlayer(player);
        }
    }