import React, { useState, useEffect } from "react";
import apiClient from "../api/apiClient"; 
import FantasyTeam from "../components/FantasyTeam"; 
import { type Player } from "@/types";
import { useToast } from "@/components/ui/use-toast"; 

const FantasyArena = () => {
  const [team, setTeam] = useState<Player[]>([]);
  const [allPlayers, setAllPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Retrieve the dynamic userId saved during login
  const userId = localStorage.getItem("currentUserId");

// 1. Fetch available pool players AND current team on component mount
  useEffect(() => {
    const fetchArenaData = async () => {
      const userId = localStorage.getItem("currentUserId");
      try {
        // Fetch all players and user's saved team in parallel
        const [playersRes, teamRes] = await Promise.all([
          apiClient.get("/players/getplayers"),
          userId ? apiClient.get(`/fantasy/${userId}`) : Promise.resolve({ data: [] })
        ]);
        
        console.log("DEBUG: Player data:", playersRes.data);
        console.log("DEBUG: Saved team data:", teamRes.data);
        
        setAllPlayers(playersRes.data);
        // Assuming teamRes.data is the list of players on the team
        setTeam(teamRes.data.players || []); 
      } catch (error) {
        console.error("Error fetching arena data:", error);
        toast({
          title: "Connection Error",
          description: "Could not sync player data with the server.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchArenaData();
  }, [toast]);

const handleAddPlayer = async (player: any) => {
  const currentUserId = localStorage.getItem("currentUserId");

  // 1. Validation check
  if (!currentUserId || currentUserId === "undefined") {
    toast({
      title: "Session Expired",
      description: "Please log in again to draft players.",
      variant: "destructive",
    });
    return;
  }

  if (team.length >= 5) {
    toast({ description: "Your roster is full! Remove a player first." });
    return;
  }

  try {
    // encode the name to handle spaces (eg Anthony Edwards -> Anthony%20Edwards)
    const playerNameEncoded = encodeURIComponent(player.player);
    
    const response = await apiClient.post(`/fantasy/${currentUserId}/add/${playerNameEncoded}`);
    
    if (response.status === 200 || response.status === 201) {
      setTeam((prev) => [...prev, player]);
      toast({ description: `${player.player} successfully drafted!` });
    }
  } catch (error: any) {
    console.error("Draft error details:", error.response?.data);
    toast({
      title: "Draft Failed",
      description: "Could not add player. Check the backend logs.",
      variant: "destructive",
    });
  }
};

  // 3. Handle to drop a player from team 
  const handleRemovePlayer = async (playerId: number) => {
    try {
      const response = await apiClient.delete(`/fantasy/${userId}/remove/${playerId}`);
      
      if (response.status === 200) {
        setTeam((prev) => prev.filter((p) => p.playerId !== playerId));
        toast({ description: "Player dropped from active roster." });
      }
    } catch (error) {
      toast({
        title: "Action Failed",
        description: "Could not remove player from server records.",
        variant: "destructive",
      });
    }
  };

  // 4. Logout 
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("currentUserId");
    // Redirect to login page
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background text-foreground font-display text-lg animate-pulse">
        Synchronizing with Free Ballin' Servers...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="border-b border-border pb-4 flex justify-between items-center">
          {/* Left side: Title and User info */}
          <div>
            <h1 className="text-3xl font-black tracking-tight font-display text-foreground">
            FANTASY ROSTER MANAGER
              </h1>
              <p className="text-muted-foreground font-body text-sm mt-1">
                Logged in as: <span className="text-primary font-semibold font-mono">{localStorage.getItem("currentUser")}</span>
              </p>
          </div>

          {/* Right side: Logout Button */}
         <button 
            onClick={() => {
              localStorage.clear(); // Clears all auth data
              window.location.href = "/login"; // Force refresh to Login
            }}
            className="text-xs font-bold text-destructive hover:text-white bg-destructive/10 hover:bg-destructive px-4 py-2 rounded-md transition-all border border-destructive"
          >
            LOGOUT
          </button>
        </header>

        {/* Pass state data down to pre-built layout props */}
        <FantasyTeam
          team={team}
          allPlayers={allPlayers}
          onAdd={(player) => handleAddPlayer(player)}
          onRemove={handleRemovePlayer}
        />
      </div>
    </div>
  );
};

export default FantasyArena;