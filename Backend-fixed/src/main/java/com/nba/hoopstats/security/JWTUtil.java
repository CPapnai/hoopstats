package com.nba.hoopstats.security;
import javax.crypto.SecretKey;
import java.util.Date;
import org.springframework.stereotype.Component;
import java.util.function.Function;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;

@Component
public class JWTUtil {
    private final String SECRET_STRING = "your-very-secure-and-long-secret-key-must-be-at-least-32-chars-long-!!!";
    private final SecretKey SECRET_KEY = new javax.crypto.spec.SecretKeySpec(
        SECRET_STRING.getBytes(), 
        "HmacSHA256"
);
    private final long TOKEN_VALIDITY = 1000 * 60 * 60 * 24;   //24 hr validity

        public String generateToken(String username) {
            return Jwts.builder()
            .subject(username)
            .issuedAt(new Date(System.currentTimeMillis()))
            .expiration(new Date(System.currentTimeMillis() + TOKEN_VALIDITY))
            .signWith(SECRET_KEY)
            .compact();
        }  

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = Jwts.parser()
        .verifyWith(SECRET_KEY)
        .build()
        .parseSignedClaims(token)
        .getPayload();
            
    return claimsResolver.apply(claims);
}
    public Boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    public Boolean validateToken(String token, String username) {
        final String extractedUsername = extractUsername(token);
        return (extractedUsername.equals(username) && !isTokenExpired(token));
    }
}