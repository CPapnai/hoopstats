import { motion } from "framer-motion";
import { ArrowUpDown, ArrowUp, ArrowDown, Plus, Check } from "lucide-react";
import { type Player, type StatKey, statLabels } from "@/types";

interface Props {
  players: Player[];
  sortBy: StatKey;
  sortDir: "asc" | "desc";
  onSort: (key: StatKey) => void;
  onAddToFantasy: (player: Player) => void;
  fantasyIds: number[];
}

const statKeys: StatKey[] = ["ppg", "rpg", "apg", "spg", "bpg", "fg_pct", "fg3_pct", "ft_pct", "trp_dbl"];

const PlayerTable = ({ players, sortBy, sortDir, onSort, onAddToFantasy, fantasyIds }: Props) => {
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-border bg-secondary">
              <th className="text-left px-4 py-3 text-muted-foreground font-semibold w-8">#</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-semibold min-w-[180px]">Player</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-semibold">POS</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-semibold">TEAM</th>
              {statKeys.map(key => (
                <th
                  key={key}
                  onClick={() => onSort(key)}
                  className="text-right px-4 py-3 text-muted-foreground font-semibold cursor-pointer hover:text-foreground transition-colors select-none"
                >
                  <span className="inline-flex items-center gap-1">
                    {statLabels[key]}
                    {sortBy === key ? (
                      sortDir === "desc" ? <ArrowDown className="w-3 h-3 text-primary" /> : <ArrowUp className="w-3 h-3 text-primary" />
                    ) : (
                      <ArrowUpDown className="w-3 h-3 opacity-30" />
                    )}
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, i) => {
              const inFantasy = fantasyIds.includes(player.playerId);
              return (
                <motion.tr
                  key={player.playerId}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors"
                >
                  <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{player.player}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground text-xs font-semibold">
                      {player.pos}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground font-medium">{player.team}</td>
                  {statKeys.map(key => (
                    <td
                      key={key}
                      className={`text-right px-4 py-3 tabular-nums ${
                        sortBy === key ? "text-primary font-bold" : "text-foreground"
                      }`}
                    >
                      {key.includes("_pct") ? `${((player[key] ?? 0) * 100).toFixed(1)}%` : (player[key] ?? 0).toFixed(1)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onAddToFantasy(player)}
                      disabled={inFantasy}
                      className={`w-7 h-7 rounded-md flex items-center justify-center transition-all ${
                        inFantasy
                          ? "bg-primary/20 text-primary cursor-default"
                          : "bg-secondary hover:bg-primary hover:text-primary-foreground text-muted-foreground"
                      }`}
                      title={inFantasy ? "In your team" : "Add to fantasy team"}
                    >
                      {inFantasy ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {players.length === 0 && (
        <div className="py-12 text-center text-muted-foreground font-body">
          No players found matching your search.
        </div>
      )}
    </div>
  );
};

export default PlayerTable;
