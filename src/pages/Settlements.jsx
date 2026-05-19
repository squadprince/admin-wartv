import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Plus,
  Edit3,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Target,
  Award,
  Zap,
  DollarSign,
  Loader2,
  Search,
  Filter,
  Flag,
  Trophy
} from "lucide-react";

const API_BASE = "http://localhost:5000/api";

const Settlements = () => {
  const [winner, setWinner] = useState(null);
  const [topKiller, setTopKiller] = useState(null);
  const [mvp, setMvp] = useState(null);
  const [isSettling, setIsSettling] = useState({
    winner: false,
    topKiller: false,
    mvp: false
  });

  // 🎯 DECLARE MATCH RESULT
  const handleDeclareWinner = async () => {
    if (!winner) return;
    setIsSettling(prev => ({ ...prev, winner: true }));
    
    // Simulate API call
    setTimeout(() => {
      console.log("🏆 WINNER 👉", teams.find(t => t.id === winner));
      alert("✅ Winner Declared Successfully!");
      setIsSettling(prev => ({ ...prev, winner: false }));
    }, 1500);
  };

  // 🔫 TOP KILLER
  const handleTopKillerSettlement = async () => {
    if (!topKiller) return;
    setIsSettling(prev => ({ ...prev, topKiller: true }));
    
    setTimeout(() => {
      console.log("🔫 TOP KILLER 👉", topKiller);
      alert("✅ Top Killer Settled!");
      setIsSettling(prev => ({ ...prev, topKiller: false }));
    }, 1500);
  };

  // 👑 MVP
  const handleMvpSettlement = async () => {
    if (!mvp) return;
    setIsSettling(prev => ({ ...prev, mvp: true }));
    
    setTimeout(() => {
      console.log("👑 MVP 👉", mvp);
      alert("✅ MVP Awarded!");
      setIsSettling(prev => ({ ...prev, mvp: false }));
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 max-w-6xl mx-auto"
    >
      {/* 🔥 HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 bg-clip-text text-transparent tracking-tight">
            <Flag className="inline h-16 w-16 mr-4 text-amber-500 -mt-2" />
            Settlement Panel
          </h1>
          <p className="text-xl text-slate-600 mt-3 font-medium">
            Finalize match results and settle all markets
          </p>
        </div>
        <div className="text-right">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all">
            <CheckCircle2 className="h-5 w-5 mr-2" />
            All Markets Ready
          </div>
        </div>
      </div>

      {/* 🔥 SETTLEMENT CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 🏆 MATCH WINNER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50/30 backdrop-blur-xl rounded-3xl shadow-2xl border border-amber-200/50 p-8 hover:shadow-3xl transition-all group"
        >
          <div className="flex items-center mb-6">
            <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-xl mr-4">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-1">Match Winner</h2>
              <div className="flex items-center text-sm text-slate-600 space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span>High Priority</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {teams.map((team) => (
              <motion.button
                key={team.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setWinner(team.id)}
                className={`w-full p-6 rounded-2xl border-4 shadow-xl transition-all group relative overflow-hidden ${
                  winner === team.id
                    ? `bg-gradient-to-br ${team.color} border-amber-400 shadow-2xl shadow-amber-300/50 ring-4 ring-amber-200/50`
                    : "bg-white/80 border-slate-200 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-100/50"
                }`}
              >
                {winner === team.id && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-amber-400/30 to-transparent -skew-x-12 transform -translate-x-8 group-hover:translate-x-0 transition-transform duration-700"
                    layoutId="winner-glow"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{team.logo}</div>
                    <div>
                      <h3 className="font-black text-xl text-white/95 drop-shadow-lg">{team.name}</h3>
                      <p className={`text-xs font-bold uppercase tracking-wide ${
                        winner === team.id ? "text-white/90" : "text-slate-600"
                      }`}>
                        DECLARE WINNER
                      </p>
                    </div>
                  </div>
                  {winner === team.id && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                    >
                      <CheckCircle2 className="h-8 w-8 text-white drop-shadow-lg" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDeclareWinner}
            disabled={!winner || isSettling.winner}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all uppercase tracking-wide text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
          >
            {isSettling.winner ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Declaring...</span>
              </>
            ) : (
              <>
                <Trophy className="h-6 w-6" />
                <span>Declare Winner</span>
              </>
            )}
          </motion.button>
        </motion.div>

        {/* 🔥 INDIVIDUAL SETTLEMENTS */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 🔫 TOP KILLER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50/30 backdrop-blur-xl rounded-3xl shadow-2xl border border-blue-200/50 p-8 hover:shadow-3xl transition-all"
          >
            <div className="flex items-center mb-8">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl mr-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 mb-1">Top Killer</h2>
                <p className="text-lg text-slate-600 font-semibold">Most Kills</p>
              </div>
            </div>

            <div className="relative mb-8">
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {players.map((player) => (
                  <motion.button
                    key={player.id}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setTopKiller(player)}
                    className={`w-full p-5 rounded-2xl border-2 shadow-md hover:shadow-xl transition-all group relative ${
                      topKiller?.id === player.id
                        ? "border-emerald-400 bg-emerald-50 shadow-emerald-200 ring-4 ring-emerald-100/50"
                        : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-blue-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                          topKiller?.id === player.id 
                            ? "bg-emerald-500 text-white shadow-lg" 
                            : "bg-gradient-to-br from-slate-100 to-slate-200 shadow-md"
                        }`}>
                          {player.name.split(' ')[1]?.[0] || 'P'}
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{player.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
                            <span className="flex items-center">
                              <Target className="h-4 w-4 mr-1 text-orange-500" />
                              {player.kills} Kills
                            </span>
                            <span className="flex items-center">
                              <Users className="h-4 w-4 mr-1 text-blue-500" />
                              {player.assists} Assists
                            </span>
                          </div>
                        </div>
                      </div>
                      {topKiller?.id === player.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="p-2 bg-emerald-100 rounded-xl shadow-md"
                        >
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleTopKillerSettlement}
              disabled={!topKiller || isSettling.topKiller}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-black py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all uppercase text-lg flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSettling.topKiller ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>Settling...</span>
                </>
              ) : (
                <>
                  <Target className="h-6 w-6" />
                  <span>Award Top Killer</span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* 👑 MVP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50/30 backdrop-blur-xl rounded-3xl shadow-2xl border border-purple-200/50 p-8 hover:shadow-3xl transition-all"
          >
            <div className="flex items-center mb-8">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-xl mr-4">
                <Crown className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 mb-1">MVP Player</h2>
                <p className="text-lg text-slate-600 font-semibold">Most Valuable Player</p>
              </div>
            </div>

            <div className="relative mb-8">
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {players.map((player) => (
                  <motion.button
                    key={`mvp-${player.id}`}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setMvp(player)}
                    className={`w-full p-5 rounded-2xl border-2 shadow-md hover:shadow-xl transition-all group relative ${
                      mvp?.id === player.id
                        ? "border-purple-400 bg-purple-50 shadow-purple-200 ring-4 ring-purple-100/50"
                        : "border-slate-200 bg-white hover:border-purple-300 hover:shadow-purple-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg ${
                          mvp?.id === player.id 
                            ? "bg-gradient-to-br from-purple-500 to-pink-600 text-white" 
                            : "bg-gradient-to-br from-slate-100 to-slate-200"
                        }`}>
                          ⭐
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{player.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
                            <span className="flex items-center">
                              <Target className="h-4 w-4 mr-1 text-orange-500" />
                              {player.kills} Kills
                            </span>
                            <span className="flex items-center">
                              <Users className="h-4 w-4 mr-1 text-blue-500" />
                              {player.assists} Assists
                            </span>
                          </div>
                        </div>
                      </div>
                      {mvp?.id === player.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="p-2 bg-purple-100 rounded-xl shadow-md"
                        >
                          <CheckCircle2 className="h-5 w-5 text-purple-600" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleMvpSettlement}
              disabled={!mvp || isSettling.mvp}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-black py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all uppercase text-lg flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSettling.mvp ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>Awarding MVP...</span>
                </>
              ) : (
                <>
                  <Crown className="h-6 w-6" />
                  <span>Award MVP</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* 🔥 SUMMARY BAR */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900/80 text-white p-8 rounded-3xl shadow-2xl backdrop-blur-xl border border-slate-700/50"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-black mb-2">
              {winner ? teams.find(t => t.id === winner)?.name : "--"}
            </div>
            <div className="text-slate-400 uppercase tracking-wide text-sm font-bold">MATCH WINNER</div>
          </div>
          <div>
            <div className="text-4xl font-black mb-2">
              {topKiller ? topKiller.name : "--"}
            </div>
            <div className="text-slate-400 uppercase tracking-wide text-sm font-bold">TOP KILLER</div>
          </div>
          <div>
            <div className="text-4xl font-black mb-2">
              {mvp ? mvp.name : "--"}
            </div>
            <div className="text-slate-400 uppercase tracking-wide text-sm font-bold">MVP</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Settlements;