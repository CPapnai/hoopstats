import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Circle, Trophy } from "lucide-react";
import axios from "axios";
import { type BallDontLieGame, type ScoreResponse } from "@/types";

const LiveScores = () => {
  const [games, setGames] = useState<BallDontLieGame[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get<ScoreResponse>("http://localhost:8080/api/scores")   // java scoreservice
      .then((response) => {
        setGames(response.data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching live scores:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {games.map((game, i) => {
        const isFinal = game.status?.toLowerCase().includes("final");
        const isLive = !isFinal && game.period > 0;
        const isUpcoming = !isLive && !isFinal;
        
        const homeWinning = game.home_team_score > game.visitor_team_score;
        const visitorWinning = game.visitor_team_score > game.home_team_score;

        return (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors shadow-sm"
          >
            {/* Status badge */}
            <div className="flex items-center justify-center mb-4 min-h-[20px]">
              {isLive ? (
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-destructive">
                  <Circle className="w-2 h-2 fill-destructive animate-pulse" />
                  LIVE · Q{game.period} · {game.time || "In Progress"}
                </span>
              ) : isFinal ? (
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  FINAL
                </span>
              ) : (
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {game.status}
                </span>
              )}
            </div>

            {/* Teams & scores */}
            <div className="space-y-3">
              {/* Visitor Team (Away) */}
              <div className="flex items-center justify-between">
                <span className={`font-display font-bold text-lg ${visitorWinning && !game.status.includes("PM") ? "text-foreground" : "text-muted-foreground"}`}>
                  {game.visitor_team.abbreviation}
                </span>
                <span className={`font-display font-bold text-2xl ${visitorWinning && !game.status.includes("PM") ? "text-foreground" : "text-muted-foreground"}`}>
                  {game.status.includes("PM") ? "-" : game.visitor_team_score}
                </span>
              </div>
              
              <div className="h-px bg-border/50" />
              
              {/* Home Team */}
              <div className="flex items-center justify-between">
                <span className={`font-display font-bold text-lg ${homeWinning && !game.status.includes("PM") ? "text-foreground" : "text-muted-foreground"}`}>
                  {game.home_team.abbreviation}
                </span>
                <span className={`font-display font-bold text-2xl ${homeWinning && !game.status.includes("PM") ? "text-foreground" : "text-primary"}`}>
                  {game.status.includes("PM") ? "-" : game.home_team_score}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}

      {games.length === 0 && (
        <div className="col-span-full py-12 text-center text-muted-foreground bg-secondary/10 rounded-xl border border-dashed border-border">
          <p className="text-sm font-body">No games scheduled for today.</p>
        </div>
      )}
    </div>
  );
};

export default LiveScores;