//created for table sorting stuff

export type StatKey = 
  | "ppg" 
  | "apg" 
  | "rpg" 
  | "spg" 
  | "bpg" 
  | "fg_pct" 
  | "fg3_pct" 
  | "ft_pct"
  | "trp_dbl";

export const statLabels: Record<StatKey, string> = {
  ppg: "PTS",
  apg: "AST",
  rpg: "REB",
  spg: "STL",
  bpg: "BLK",
  fg_pct: "FG%",
  fg3_pct: "3P%",
  ft_pct: "FT%",
  trp_dbl: "TD"
};