import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

// 🔥 DUMMY DATA
const betsData = [
  {
    id: "BET001",
    userId: "u1",
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=1",
    tournament: "IPL",
    market: "Match Winner",
    odds: 1.8,
    betAmount: 1000,
    result: "won",
    winAmount: 1800,
    date: "2026-04-22",
  },
  {
    id: "BET002",
    userId: "u1",
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=1",
    tournament: "IPL",
    market: "Top Batsman",
    odds: 2.5,
    betAmount: 500,
    result: "lost",
    winAmount: 0,
    date: "2026-04-21",
  },
];

const resultFilters = ["all", "won", "lost"];
const tournaments = ["all", "IPL", "World Cup"];

const Bets = () => {
  const [search, setSearch] = useState("");
  const [resultFilter, setResultFilter] = useState("all");
  const [tournamentFilter, setTournamentFilter] = useState("all");

  const navigate = useNavigate();

  // 🔍 FILTER LOGIC
  const filteredData = useMemo(() => {
    return betsData.filter((b) => {
      const matchSearch =
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.id.toLowerCase().includes(search.toLowerCase());

      const matchResult =
        resultFilter === "all" || b.result === resultFilter;

      const matchTournament =
        tournamentFilter === "all" ||
        b.tournament === tournamentFilter;

      return matchSearch && matchResult && matchTournament;
    });
  }, [search, resultFilter, tournamentFilter]);

  // 📊 STATS
  const stats = useMemo(() => {
    let totalBet = 0;
    let totalWin = 0;

    betsData.forEach((b) => {
      totalBet += b.betAmount;
      totalWin += b.winAmount;
    });

    return {
      totalBets: betsData.length,
      totalBet,
      totalWin,
      profit: totalBet - totalWin, // admin profit
    };
  }, []);

  return (
    <div className="p-6 space-y-6">

      {/* 🔥 STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat title="Total Bets" value={stats.totalBets} />
        <Stat title="Total Bet Amount" value={`₹${stats.totalBet}`} />
        <Stat title="Total Win Paid" value={`₹${stats.totalWin}`} red />
        <Stat title="Admin Profit" value={`₹${stats.profit}`} green />
      </div>

      {/* 🔥 FILTER BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 md:justify-between">

        {/* SEARCH */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search user / bet..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
          />
        </div>

        {/* RESULT FILTER */}
        <div className="flex gap-2 flex-wrap">
          {resultFilters.map((r) => (
            <button
              key={r}
              onClick={() => setResultFilter(r)}
              className={`px-3 py-1 text-xs rounded capitalize ${
                resultFilter === r
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* TOURNAMENT FILTER */}
        <div className="flex gap-2 flex-wrap">
          {tournaments.map((t) => (
            <button
              key={t}
              onClick={() => setTournamentFilter(t)}
              className={`px-3 py-1 text-xs rounded ${
                tournamentFilter === t
                  ? "bg-purple-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* 🔥 TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">
        <div className="overflow-x-auto">

          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="p-3 text-left">Bet ID</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Tournament</th>
                <th className="p-3 text-left">Market</th>
                <th className="p-3 text-center">Odds</th>
                <th className="p-3 text-right">Bet</th>
                <th className="p-3 text-right">Win</th>
                <th className="p-3 text-center">Result</th>
                <th className="p-3 text-center">Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((b) => (
                <tr
                  key={b.id}
                  onClick={() => navigate(`/user-detail/${b.userId}`)}
                  className="border-b hover:bg-slate-50 cursor-pointer"
                >
                  <td className="p-3 font-medium">{b.id}</td>

                  <td className="p-3 flex items-center gap-2">
                    <img src={b.avatar} className="w-8 h-8 rounded-full" />
                    {b.name}
                  </td>

                  <td className="p-3">{b.tournament}</td>
                  <td className="p-3">{b.market}</td>

                  <td className="p-3 text-center">{b.odds}</td>

                  <td className="p-3 text-right text-red-500 font-semibold">
                    ₹{b.betAmount}
                  </td>

                  <td className="p-3 text-right text-green-600 font-semibold">
                    ₹{b.winAmount}
                  </td>

                  <td className="p-3 text-center">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        b.result === "won"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {b.result}
                    </span>
                  </td>

                  <td className="p-3 text-center text-slate-500">
                    {b.date}
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center p-6 text-slate-400">
                    No bets found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
};

// 🔹 STAT COMPONENT
const Stat = ({ title, value, green, red }) => (
  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow">
    <p className="text-xs text-slate-500">{title}</p>
    <p
      className={`text-lg font-bold ${
        green ? "text-green-600" : red ? "text-red-500" : ""
      }`}
    >
      {value}
    </p>
  </div>
);

export default Bets;