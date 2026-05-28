package com.nba.hoopstats.controller;

//import java.net.http.HttpResponse;
import java.util.List;

//import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.nba.hoopstats.entity.Player;
import com.nba.hoopstats.service.NBAService;

@RestController
@RequestMapping(path = "/api/v1/players")  //url for backend
@CrossOrigin(origins = "http://localhost:8081") //for frontend

public class NBAController {

    private final NBAService service;

    //@Autowired
    public NBAController(NBAService service){
        this.service = service;
    }

    @GetMapping(value = "/getplayers", produces = "application/json; charset=UTF-8")                                     //used for fetch operation
    public List<Player> getPlayers(         
    @RequestParam(required = false) String player,                //RequestParam requests for fields, required=false means not every field is required
    @RequestParam(required = false) String team, 
    @RequestParam(required = false) String pos){

        if(player != null) return service.findByPlayer(player);   //if player field not null in func call, return using findByPlayer function of serivce layer

        else if(team != null) return service.findByTeam(team);

        else{
            return service.getPlayers();                          //if every field empty, return list of all players
        }
    }

    @GetMapping("/sort")
    public List<Player> getSortedPlayers(@RequestParam (defaultValue = "ppg") String sortBy) {  //sortBy goves the attribute by which players are sorted, by default it sorts by ppg
        return service.sortPlayers(sortBy);
    }
    
    @PostMapping("/newplayer")                                                 //used to add/create new 
    public ResponseEntity<Player> addPlayer(@RequestBody Player player){
        Player newPlayer = service.addPlayer(player);            //first command goes to service layer, then to repository
        return new ResponseEntity<>(newPlayer, HttpStatus.CREATED);
    }
    
    @PutMapping("/updplayer")                                                  //used to update existing record
    public ResponseEntity<Player> updPlayer(@RequestBody Player player){
        Player updatedPlayer = service.updateOptional(player);

        if(updatedPlayer != null){
            return new ResponseEntity<>(updatedPlayer, HttpStatus.OK);
        }

        else{
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
    
    @DeleteMapping("/{pname}")
    public ResponseEntity<Void> delPlayer(@PathVariable String pname){
        service.deleteByPlayer(pname);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        
    }
}