export interface BallDontLieGame {
  id: number;
  date: string;
  home_team: {
    abbreviation: string;
    full_name: string;
  };
  visitor_team: {
    abbreviation: string;
    full_name: string;
  };
  home_team_score: number;
  visitor_team_score: number;
  period: number;
  status: string; // any string components, like "live"
  time: string;
}

export interface ScoreResponse {
  data: BallDontLieGame[];
}