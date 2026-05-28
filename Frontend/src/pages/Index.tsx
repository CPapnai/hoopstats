import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Filter, Trophy, BarChart3, Newspaper, Zap } from "lucide-react";
import PlayerTable from "@/components/PlayerTable";
import FantasyArena from "@/pages/FantasyArena";
import NBANews from "@/components/NBANews";
import LiveScores from "@/components/LiveScores";
import { type Player, type StatKey } from "@/types";

const positions = ["G", "F", "C", "G-F", "F-G"];
const statLabels: Record<StatKey, string> = {
  ppg: "Points",
  rpg: "Rebounds",
  apg: "Assists",
  spg: "Steals",
  bpg: "Blocks",
  fg_pct: "FG%",
  fg3_pct: "3FG%",
  ft_pct: "FT%",
  trp_dbl: "TD"
};

const tabs = [
  { id: "stats", label: "Player Stats", icon: BarChart3 },
  { id: "scores", label: "Live Scores", icon: Zap },
  { id: "fantasy", label: "Fantasy Team", icon: Trophy },
  { id: "news", label: "NBA News", icon: Newspaper },
] as const;

type Tab = typeof tabs[number]["id"];

const Index = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("stats");
  const [search, setSearch] = useState("");
  const [positionFilter, setPositionFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<StatKey>("ppg");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [fantasyTeam, setFantasyTeam] = useState<Player[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNBAData = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8080/api/v1/players/getplayers");
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();

        const normalizedPlayers = data.map((p: any) => ({
          ...p,
          fg_pct: p.fg_Pct,
          fg3_pct: p.fg3_Pct,
          ft_pct: p.ft_Pct,
          fg2_pct: p.fg2_Pct,
          efg_pct: p.efg_Pct,
          trp_dbl: p.trp_Dbl,
        }));
        setPlayers(normalizedPlayers);
      } catch (error) {
        console.error("Error fetching NBA data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNBAData();
  }, []);

  const filteredPlayers = players
    .filter(player => {
      const matchesSearch = player.player.toLowerCase().includes(search.toLowerCase());
      const matchesPosition = positionFilter === "ALL" || player.pos === positionFilter;
      return matchesSearch && matchesPosition;
    })
    .sort((a, b) => {
      const valA = a[sortBy] ?? 0;
      const valB = b[sortBy] ?? 0;
      return sortDir === "desc" ? (valB as number) - (valA as number) : (valA as number) - (valB as number);
    });

  const toggleSort = (key: StatKey) => {
    if (sortBy === key) setSortDir(d => d === "desc" ? "asc" : "desc");
    else { setSortBy(key); setSortDir("desc"); }
  };

  const addToFantasy = (player: Player) => {
    if (fantasyTeam.length >= 5 || fantasyTeam.find(p => p.playerId === player.playerId)) return;
    setFantasyTeam(prev => [...prev, player]);
  };

  const removeFromFantasy = (id: number) => {
    setFantasyTeam(prev => prev.filter(p => p.playerId !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold tracking-wider text-foreground font-display">
              HOOPSTATS
            </h1>
          </div>
          <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  // Security interceptor check for fantasy
                  if (tab.id === "fantasy") {
                    const token = localStorage.getItem("authToken");
                    if (!token) {
                      navigate("/login");
                      return;
                    }
                  }
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all font-body ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground font-display mb-2">
            {activeTab === "stats" ? "NBA PLAYER STATS" : activeTab === "scores" ? "LIVE SCORES" : activeTab === "fantasy" ? "BUILD YOUR SQUAD" : "NBA NEWS"}
          </h2>
          <p className="text-muted-foreground font-body text-lg">
            {activeTab === "stats"
              ? "Browse, search, and compare stats for top NBA players."
              : activeTab === "scores"
              ? "Today's games — scores updated in real time."
              : activeTab === "fantasy"
              ? "Manage your active full-stack squad lineups dynamically."
              : "Latest headlines, trades, and updates from around the league."}
          </p>
        </motion.div>
      </section>

      <main className="container mx-auto px-4 pb-12">
        {activeTab === "stats" ? (
          <motion.div
            key="stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col md:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search players..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-body"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <select
                  value={positionFilter}
                  onChange={e => setPositionFilter(e.target.value)}
                  className="px-4 py-3 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-body"
                >
                  <option value="ALL">All Positions</option>
                  {positions.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={e => { setSortBy(e.target.value as StatKey); setSortDir("desc"); }}
                  className="px-4 py-3 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-body"
                >
                  {(Object.entries(statLabels) as [StatKey, string][]).map(([key, label]) => (
                    <option key={key} value={key}>Sort: {label}</option>
                  ))}
                </select>
              </div>
            </div>

            <PlayerTable
              players={filteredPlayers}
              sortBy={sortBy}
              sortDir={sortDir}
              onSort={toggleSort}
              onAddToFantasy={addToFantasy}
              fantasyIds={fantasyTeam.map(p => p.playerId)}
            />
          </motion.div>
        ) : activeTab === "scores" ? (
          <motion.div
            key="scores"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <LiveScores />
          </motion.div>
        ) : activeTab === "fantasy" ? (
          <motion.div
            key="fantasy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <FantasyArena />
          </motion.div>
        ) : (
          <motion.div
            key="news"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <NBANews />
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Index;