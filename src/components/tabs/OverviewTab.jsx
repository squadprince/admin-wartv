import React from "react";
import StatCard from "../Dashbord/StatCard.jsx";

import {
  Target,
  Trophy,
  TrendingUp,
  TrendingDown,
  DollarSign,
} from "lucide-react";

const Overview = ({ user }) => {
  return (
    <div className="space-y-6">

      {/* 🔥 STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Bets"
          value={user.stats.totalBets}
          icon={Target}
        />

        <StatCard
          title="Wins"
          value={user.stats.wins}
          icon={Trophy}
          change="+12%"
        />

        <StatCard
          title="Losses"
          value={user.stats.losses}
          icon={TrendingDown}
          changeType="negative"
        />

        <StatCard
          title="User Profit"
          value={`₹${user.stats.profit}`}
          icon={TrendingUp}
          change="+8%"
        />

        <StatCard
          title="Admin Profit"
          value={`₹${user.stats.adminProfit}`}
          icon={DollarSign}
          change="+5%"
        />

      </div>

      {/* 🔥 OPTIONAL: EXTRA SECTION (PRO UI) */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-3">
          User Summary
        </h3>

        <p className="text-sm text-slate-500">
          This user has placed <b>{user.stats.totalBets}</b> bets with a total
          profit of <b>₹{user.stats.profit}</b>. Performance shows{" "}
          <b>{user.stats.wins}</b> wins and{" "}
          <b>{user.stats.losses}</b> losses.
        </p>
      </div>

    </div>
  );
};

export default Overview;