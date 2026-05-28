package com.nba.hoopstats.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import org.hibernate.annotations.Formula;

import jakarta.persistence.Column;


@Entity    //Entity of JPA, every entity maps to a table in the database
@Table(name = "nba_stats")    //Name of the table is not Player, so give actual name here

public class Player {

@Id
@GeneratedValue(strategy =  GenerationType.IDENTITY)
@Column(name = "id")
private Long playerId;   

@Column (name = "player", unique = true)    
    private String player;
    private Integer age;
    private String team;
    private String pos;

    private Integer g;
    private Integer gs;
    private Integer mp;

    private Integer fg;
    private Integer fga;

    @Column(name = "fg_pct")
    private Double fg_pct;

    private Integer fg3;
    private Integer fg3a;

    @Column(name = "fg3_pct")
    private Double fg3_pct;

    private Integer fg2;
    private Integer fg2a;

    @Column(name = "fg2_pct")
    private Double fg2_pct;

    @Column(name = "efg_pct")
    private Double efg_pct;

    private Integer ft;
    private Integer fta;

    @Column(name = "ft_pct")
    private Double ft_pct;
    private Integer trb;
    private Integer ast;
    private Integer stl;
    private Integer blk;
    private Integer tov;

    private Integer pts;

    @Column(name = "trp_dbl")
    private Integer trp_dbl;

    @Formula( "pts * 1.0 / NULLIF(g,0)")
    private double ppg;

    @Formula("trb * 1.0 / NULLIF(g,0)")
    private double rpg;

    @Formula("ast * 1.0 / NULLIF(g,0)")
    private double apg;

    @Formula("blk * 1.0 / NULLIF(g,0)")
    private double bpg;

    @Formula("stl * 1.0 / NULLIF(g,0)")
    private double spg;

    @Formula("tov * 1.0 / NULLIF(g,0)")
    private double tpg;


//GETTERS 

public Long getPlayerId() {
    return playerId;
}
public String getPlayer() {
    return player;
}
public Integer getAge() {
    return age;
}
public String getTeam() {
    return team;
}
public String getPos() {
    return pos;
}
public Integer getG() {
    return g;
}
public Integer getGs() {
    return gs;
}
public Integer getMp() {
    return mp;
}
public Integer getFg() {
    return fg;
}
public Integer getFga() {
    return fga;
}
public Double getFg_Pct() {
    return fg_pct;
}
public Integer getFg3() {
    return fg3;
}
public Integer getFg3a() {
    return fg3a;
}
public Double getFg3_Pct() {
    return fg3_pct;
}
public Integer getFg2() {
    return fg2;
}
public Integer getFg2a() {
    return fg2a;
}
public Double getFg2_Pct() {
    return fg2_pct;
}
public Double getEfg_Pct() {
    return efg_pct;
}
public Integer getFt() {
    return ft;
}
public Integer getFta() {
    return fta;
}
public Double getFt_Pct() {
    return ft_pct;
}
public Integer getTrb() {
    return trb;
}
public Integer getAst() {
    return ast;
}
public Integer getStl() {
    return stl;
}
public Integer getBlk() {
    return blk;
}
public Integer getTov() {
    return tov;
}

public Integer getPts() {
    return pts;
}
public Integer getTrp_Dbl() {
    return trp_dbl;
}

public double getPpg() {
    return Math.round(ppg * 10.0) / 10.0;
}

public double getRpg() {
    return Math.round(rpg * 10.0) / 10.0;
}
public double getApg() {
    return Math.round(apg * 10.0) / 10.0;
}
public double getBpg() {
    return Math.round(bpg * 10.0) / 10.0;
}
public double getSpg() {
    return Math.round(spg * 10.0) / 10.0;
}
public double getTpg() {
    return Math.round(tpg * 10.0) / 10.0;
}

//SETTERS

public void setPlayerId(Long playerId) {
    this.playerId = playerId;
}
public void setPlayer(String player) {
    this.player = player;
}
public void setAge(Integer age) {
    this.age = age;
}
public void setTeam(String team) {
    this.team = team;
}
public void setPos(String pos) {
    this.pos = pos;
}
public void setG(Integer g) {
    this.g = g;
}
public void setGs(Integer gs) {
    this.gs = gs;
}
public void setMp(Integer mp) {
    this.mp = mp;
}
public void setFg(Integer fg) {
    this.fg = fg;
}
public void setFga(Integer fga) {
    this.fga = fga;
}
public void setFg_Pct(Double fg_pct) {
    this.fg_pct = fg_pct;
}
public void setFg3(Integer fg3) {
    this.fg3 = fg3;
}
public void setFg3a(Integer fg3a) {
    this.fg3a = fg3a;
}
public void setFg3_Pct(Double fg3_pct) {
    this.fg3_pct = fg3_pct;
}
public void setFg2(Integer fg2) {
    this.fg2 = fg2;
}
public void setFg2a(Integer fg2a) {
    this.fg2a = fg2a;
}
public void setFg2_Pct(Double fg2_pct) {
    this.fg2_pct = fg2_pct;
}
public void setEfg_Pct(Double efg_pct) {
    this.efg_pct = efg_pct;
}
public void setFt(Integer ft) {
    this.ft = ft;
}
public void setFta(Integer fta) {
    this.fta = fta;
}
public void setFt_Pct(Double ft_pct) {
    this.ft_pct = ft_pct;
}
public void setTrb(Integer trb) {
    this.trb = trb;
}
public void setAst(Integer ast) {
    this.ast = ast;
}
public void setStl(Integer stl) {
    this.stl = stl;
}
public void setBlk(Integer blk) {
    this.blk = blk;
}
public void setTov(Integer tov) {
    this.tov = tov;
}
public void setPts(Integer pts) {
    this.pts = pts;
}

public void setPpg(double ppg) {
    this.ppg = ppg;
}

public void setRpg(double rpg) {
    this.rpg = rpg;
}
public void setApg(double apg) {
    this.apg = apg;
}
public void setBpg(double bpg) {
    this.bpg = bpg;
}
public void setSpg(double spg) {
    this.spg = spg;
}
public void setTpg(double tpg) {
    this.tpg = tpg;
}
public void setTrp_Dbl(Integer trp_dbl) {
    this.trp_dbl = trp_dbl;
}

@Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Player)) return false;
        Player other = (Player) o;
        if (this.getPlayerId() == null || other.getPlayerId() == null) return false;
        return this.getPlayerId().equals(other.getPlayerId());
    }

@Override
    public int hashCode() {
        return playerId != null ? playerId.hashCode() : 0;
    }

public Player(){    //no-arg constructor, allows to create a player without initializing any values

}

}