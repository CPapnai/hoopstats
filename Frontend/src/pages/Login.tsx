import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Trophy } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleViewMode = () => {
    setIsRegistering(!isRegistering);
    setError("");
    setSuccessMessage("");
    setUsername("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    if (isRegistering && password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }
    
    try {

    if (isRegistering) {
      await axios.post("http://localhost:8080/api/v1/user/register", {
      username: username,
      password: password 
      });
  
      setSuccessMessage("Account created successfully! You can now log in below.");
      setIsRegistering(false);
      setPassword("");
    } else {
        const response = await axios.post("http://localhost:8080/api/v1/user/login", {
          username: username,
          password: password
        });

        if (response.data.token) {
          localStorage.setItem("authToken", response.data.token);
          localStorage.setItem("currentUser", response.data.username);
          localStorage.setItem("currentUserId", response.data.userId); // Saves database primary key ID cleanly

          navigate("/"); 
        }
      }
    } catch (err: any) {
      if (isRegistering) {
        setError(err.response?.data?.error || "Registration failed. Username may already be taken.");
      } else {
        setError(err.response?.data?.error || "Invalid username or password. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center px-4">
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
          <Trophy className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold tracking-wider text-foreground font-display">
          HOOPSTATS
        </h1>
      </div>

      {/* Styled Theme Match Card */}
      <div className="w-full max-w-md p-8 bg-card border border-border rounded-xl shadow-xl">
        <h2 className="text-2xl font-bold text-foreground font-display tracking-wide mb-1 text-center uppercase">
          {isRegistering ? "CREATE ACCOUNT" : "LOG IN"}
        </h2>
        <p className="text-muted-foreground font-body text-sm text-center mb-6">
          {isRegistering ? "Sign up to start managing your fantasy arena" : "Sign in to access your Fantasy Team"}
        </p>
        
        {/* Error Notification Block */}
        {error && (
          <div className="p-3 mb-4 text-sm font-medium border border-destructive/50 bg-destructive/10 text-destructive rounded-lg animate-fadeIn">
            {error}
          </div>
        )}

        {/* Success Registration Notification Block */}
        {successMessage && (
          <div className="p-3 mb-4 text-sm font-medium border border-green-500/50 bg-green-500/10 text-green-400 rounded-lg animate-fadeIn">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
          {/* Username Input Group */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-sm font-medium text-foreground font-body">
              Username
            </label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
              placeholder="Enter your username"
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-body transition-all"
            />
          </div>

          {/* Password Input Group */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-sm font-medium text-foreground font-body">
              Password
            </label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-body transition-all"
            />
          </div>

          {/* Confirm Password Input Group (Conditionally rendered when registering) */}
          {isRegistering && (
            <div className="flex flex-col gap-2 text-left animate-fadeIn">
              <label className="text-sm font-medium text-foreground font-body">
                Confirm Password
              </label>
              <input 
                type="password" 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)} 
                required 
                placeholder="Confirm your password"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-body transition-all"
              />
            </div>
          )}

          {/* Glowing Primary Orange Theme Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 mt-2 bg-primary text-primary-foreground font-bold font-body rounded-lg hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? "Processing..." : isRegistering ? "Sign Up" : "Sign In"}
          </button>
        </form>

        {/* Dynamic Mode Switching Footer Link Row */}
        <div className="mt-6 text-center text-sm font-body">
          <span className="text-muted-foreground">
            {isRegistering ? "Already have an account? " : "Don't have an account? "}
          </span>
          <button
            type="button"
            onClick={toggleViewMode}
            className="text-primary hover:underline font-medium focus:outline-none cursor-pointer"
          >
            {isRegistering ? "Sign In here" : "Register here"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;