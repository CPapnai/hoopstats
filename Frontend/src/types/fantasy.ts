import { type Player } from "./player";
import type { User } from "./user";

export interface FantasyTeam {
  fantasyId: number;
  teamName: string;
  owner: User;
  players: Player[];
}