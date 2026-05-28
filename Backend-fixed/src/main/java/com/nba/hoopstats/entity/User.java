package com.nba.hoopstats.entity;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)    //generates id
@Column(name = "id")
private Long userId;
private String username;
private String pwd;
private String auth_role;
private Boolean enabled;

@JsonBackReference
@OneToOne(mappedBy = "owner", cascade = CascadeType.ALL)
private FantasyTeam fantasyTeam;

public Long getuserId() {
    return userId;
}
public String getUsername() {
    return username;
}
public String getPwd() {
    return pwd;
}
public String getAuth_role() {
    return auth_role;
}
public Boolean getEnabled() {
    return enabled;
}

public void setuserId(Long userId) {
    this.userId = userId;
}
public void setUsername(String username) {
    this.username = username;
}
public void setPwd(String pwd) {
    this.pwd = pwd;
}
public void setAuth_role(String auth_role) {
    this.auth_role = auth_role;
}
public void setEnabled(Boolean enabled) {
    this.enabled = enabled;
}

public Long getUserId() {
    return userId;
}
public void setUserId(Long userId) {
    this.userId = userId;
}
public FantasyTeam getFantasyTeam() {
    return fantasyTeam;
}
public void setFantasyTeam(FantasyTeam fantasyTeam) {
    this.fantasyTeam = fantasyTeam;
}


public User(){
}
    
}