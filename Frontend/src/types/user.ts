import { type FantasyTeam } from "./fantasy";

export interface User {
  userId: number;
  username: string;
  auth_role: string;
  enabled: boolean;
  fantasyTeam?: FantasyTeam;
}