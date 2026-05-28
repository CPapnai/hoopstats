import { motion, AnimatePresence } from "framer-motion";
import { X, UserPlus, Trophy, Users } from "lucide-react";
import { type Player } from "@/types";

interface Props {
  team: Player[];
  onRemove: (id: number) => void;
  allPlayers: Player[];
  onAdd: (player: Player) => void;
}

const slots = [0, 1, 2, 3, 4];

const FantasyTeam = ({ team, onRemove, allPlayers, onAdd }: Props) => {
  const available = allPlayers.filter(p => !team.find(t => t.playerId === p.playerId));
  const totalPts = team.reduce((s, p) => s + p.ppg, 0);
  const totalReb = team.reduce((s, p) => s + p.rpg, 0);
  const totalAst = team.reduce((s, p) => s + p.apg, 0);

  return (
    <div className="space-y-8">
      {/* Team Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Total PTS", value: totalPts.toFixed(1), icon: Trophy },
          { label: "Total REB", value: totalReb.toFixed(1), icon: Users },
          { label: "Total AST", value: totalAst.toFixed(1), icon: Users },
        ].map(stat => (
          <div
            key={stat.label}
            className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <stat.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm font-body">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground font-display">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Roster Slots */}
      <div>
        <h3 className="text-xl font-bold text-foreground font-display mb-4">YOUR ROSTER</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {slots.map(i => {
              const player = team[i];
              return player ? (
                <motion.div
                  key={player.playerId}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="relative bg-card border border-primary/30 rounded-xl p-5 flex flex-col items-center text-center group"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                >
                  <button
                    onClick={() => onRemove(player.playerId)}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-primary font-display font-bold text-lg">
                      {player.player.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <p className="font-bold text-foreground text-sm font-body">{player.player}</p>
                  <p className="text-muted-foreground text-xs font-body">{player.pos} · {player.team}</p>
                  <div className="mt-3 flex gap-3 text-xs font-body">
                    <span className="text-primary font-semibold">{player.ppg} PTS</span>
                    <span className="text-muted-foreground">{player.rpg} REB</span>
                    <span className="text-muted-foreground">{player.apg} AST</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`empty-${i}`}
                  layout
                  className="border-2 border-dashed border-border rounded-xl p-5 flex flex-col items-center justify-center min-h-[160px]"
                >
                  <UserPlus className="w-8 h-8 text-muted-foreground/30 mb-2" />
                  <p className="text-muted-foreground/50 text-xs font-body">Slot {i + 1}</p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Available Players */}
      {team.length < 5 && (
        <div>
          <h3 className="text-xl font-bold text-foreground font-display mb-4">AVAILABLE PLAYERS</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {available.map(player => (
              <button
                key={player.playerId}
                onClick={() => onAdd(player)}
                className="bg-card border border-border rounded-lg p-4 flex items-center gap-3 hover:border-primary/50 transition-all text-left group"
              >
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <span className="text-foreground font-display font-bold text-xs">
                    {player.player.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm font-body truncate">{player.player}</p>
                  <p className="text-muted-foreground text-xs font-body">{player.pos} · {player.team} · {(player.ppg ?? 0).toFixed(1)} PPG</p>   {/*only one digit after decimal*/}
                </div>
                <UserPlus className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FantasyTeam;