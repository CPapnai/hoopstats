package com.nba.hoopstats.security;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JWTRequestFilter jwtRequestFilter;

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:8081")); // Your React app
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type")); // Crucial: Must allow Authorization header!
        configuration.setAllowCredentials(true);
    
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // Apply to all endpoints
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.
        csrf(csrf -> csrf.disable()).   //csrf not needed for stateless
        cors(Customizer.withDefaults()).
        authorizeHttpRequests(request -> request.requestMatchers("/api/v1/players/**").permitAll().
        requestMatchers(org.springframework.http.HttpMethod.OPTIONS, "/**").permitAll().
        requestMatchers("/api/v1/user/register").permitAll().
        requestMatchers("/api/v1/user/login").permitAll().
        requestMatchers("/error").permitAll().
        requestMatchers("/api/v1/fantasy/**").authenticated().
        anyRequest().authenticated()).    
        //httpBasic(basic -> {}).      gives popup instead of login page, not needed in stateless jwt
        sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));  //stateless session
        http.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder(){        //bcrypt encoding 
        return new BCryptPasswordEncoder();
    }

}
