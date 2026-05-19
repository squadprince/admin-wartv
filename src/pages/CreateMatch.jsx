import React, { useState } from "react";
import { motion, AnimatePresence  } from "framer-motion";
import axios from "axios";
import {
  Award,
  Play,
  MapPin,
  Clock,
  Video,
  Users,
  CheckCircle2,
  Loader2,
  Zap,
  Crown,
} from "lucide-react";

const teamsData = [
  { _id: "1", name: "Team Alpha", logo: "" },
  { _id: "2", name: "Team Beta", logo: "" },
  { _id: "3", name: "Team Gamma", logo: "" },
  { _id: "4", name: "Team Delta", logo: "" },
  { _id: "5", name: "Team Echo", logo: "" },
  { _id: "6", name: "Team Foxtrot", logo: "" },
];

const CreateMatchPage = () => {
  const [matchType, setMatchType] = useState("team");
  const [teamA, setTeamA] = useState(null);
  const [teamB, setTeamB] = useState(null);
  const [multiTeams, setMultiTeams] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    tournamentId: "",
    name: "",
    map: "",
    startTime: "",
    endTime: "",
    streamUrl: "",
  });

  const buildParticipants = () => {
    if (matchType === "team") {
      return [{ id: teamA?._id }, { id: teamB?._id }];
    } else {
      return multiTeams.map((t) => ({ id: t._id }));
    }
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      if (matchType === "team" && (!teamA || !teamB)) {
        return alert("⚠️ Select 2 teams for Team vs Team");
      }

      if (matchType === "battle_royale" && multiTeams.length < 2) {
        return alert("⚠️ Select at least 2 teams for Battle Royale");
      }

      const payload = {
        ...form,
        matchType,
        participants: buildParticipants(),
      };

      console.log("🚀 PAYLOAD 👉", payload);
      await axios.post("/api/match/create", payload);
      alert("✅ Match Created Successfully!");
      
      setForm({ tournamentId: "", name: "", map: "", startTime: "", endTime: "", streamUrl: "" });
      setTeamA(null);
      setTeamB(null);
      setMultiTeams([]);

    } catch (err) {
      console.error(err);
      alert("❌ Error creating match");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* 🔥 PAGE HEADER - Matches Admin UI */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-slate-600 bg-clip-text text-transparent">
            <Play className="inline h-12 w-12 mr-4 text-blue-500 -mt-1" />
            Create Match
          </h2>
          <p className="text-slate-600 mt-2">Set up your next tournament showdown</p>
        </div>
        <div className="flex items-center space-x-3 text-sm text-slate-500">
          <span>Match Type:</span>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            matchType === "team" 
              ? "bg-blue-100 text-blue-800" 
              : "bg-purple-100 text-purple-800"
          }`}>
            {matchType === "team" ? "Team vs Team" : "Battle Royale"}
          </div>
          <span>{multiTeams.length || 2}+ Teams</span>
        </div>
      </div>

      {/* 🔥 MAIN CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* 🔥 FORM COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-200/50 p-8 xl:p-12"
        >
          <div className="space-y-8">
            
            {/* MATCH TYPE SELECTOR */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-6 flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-500" />
                Match Format
              </label>
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMatchType("team")}
                  className={`group relative p-6 rounded-2xl border-2 transition-all ${
                    matchType === "team"
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 border-blue-500 shadow-lg shadow-blue-200"
                      : "border-slate-200 hover:border-blue-300 hover:shadow-lg bg-slate-50"
                  }`}
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <Zap className="h-10 w-10 mb-3 text-white/90" />
                    <h3 className="font-bold text-lg mb-1 text-white">Team Battle</h3>
                    <p className="text-sm opacity-90">1v1 Showdown</p>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMatchType("battle_royale")}
                  className={`group relative p-6 rounded-2xl border-2 transition-all ${
                    matchType === "battle_royale"
                      ? "bg-gradient-to-br from-purple-500 to-pink-600 border-purple-500 shadow-lg shadow-purple-200"
                      : "border-slate-200 hover:border-purple-300 hover:shadow-lg bg-slate-50"
                  }`}
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <Crown className="h-10 w-10 mb-3 text-white/90" />
                    <h3 className="font-bold text-lg mb-1 text-white">Battle Royale</h3>
                    <p className="text-sm opacity-90">Multi-team chaos</p>
                  </div>
                </motion.button>
              </div>
            </div>

            {/* FORM FIELDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <Award className="h-4 w-4 mr-2 text-indigo-500" />
                  Match Name
                </label>
                <input
                  type="text"
                  placeholder="Grand Finals - Alpha vs Beta"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-orange-500" />
                  Map
                </label>
                <input
                  type="text"
                  placeholder="Dust II / Erangel"
                  value={form.map}
                  onChange={(e) => setForm({ ...form, map: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-green-500" />
                  Start Time
                </label>
                <input
                  type="datetime-local"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-red-500" />
                  End Time
                </label>
                <input
                  type="datetime-local"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                <Video className="h-4 w-4 mr-2 text-purple-500" />
                YouTube Stream URL
              </label>
              <input
                type="url"
                placeholder="https://youtube.com/watch?v=..."
                value={form.streamUrl}
                onChange={(e) => setForm({ ...form, streamUrl: e.target.value })}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              />
            </div>
          </div>
        </motion.div>

        {/* 🔥 TEAMS COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-200/50 p-8 xl:p-12"
        >
          <AnimatePresence mode="wait">
            {matchType === "team" ? (
              <motion.div
                key="team"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="flex items-center mb-8">
                  <Zap className="h-8 w-8 text-blue-500 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">Team vs Team</h3>
                </div>

                <div className="space-y-6">
                  {/* TEAM A */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Team A
                    </label>
                    <div className="relative">
                      <select
                        value={teamA?._id || ""}
                        onChange={(e) => {
                          const team = teamsData.find(t => t._id === e.target.value);
                          setTeamA(team);
                        }}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none"
                      >
                        <option value="">Choose Team A</option>
                        {teamsData.map((team) => (
                          <option key={team._id} value={team._id}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                      {teamA && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 p-1.5 bg-emerald-100 rounded-lg"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* TEAM B */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Team B
                    </label>
                    <div className="relative">
                      <select
                        value={teamB?._id || ""}
                        onChange={(e) => {
                          const team = teamsData.find(t => t._id === e.target.value);
                          setTeamB(team);
                        }}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none"
                      >
                        <option value="">Choose Team B</option>
                        {teamsData.map((team) => (
                          <option key={team._id} value={team._id}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                      {teamB && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 p-1.5 bg-emerald-100 rounded-lg"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="battle"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="flex items-center mb-8">
                  <Crown className="h-8 w-8 text-purple-500 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">
                    Battle Royale <span className="text-purple-500">({multiTeams.length}/32)</span>
                  </h3>
                </div>

                <div className="max-h-96 overflow-y-auto space-y-3">
                  {teamsData.map((team) => (
                    <motion.button
                      key={team._id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setMultiTeams(prev => 
                          prev.find(t => t._id === team._id)
                            ? prev.filter(t => t._id !== team._id)
                            : [...prev, team].slice(0, 32)
                        );
                      }}
                      className={`w-full p-4 rounded-xl border-2 transition-all shadow-sm flex items-center justify-between group ${
                        multiTeams.find(t => t._id === team._id)
                          ? "bg-gradient-to-r from-purple-500 to-pink-600 border-purple-500 text-white shadow-lg"
                          : "border-slate-200 hover:border-purple-300 hover:shadow-md bg-slate-50"
                      }`}
                    >
                      <span className="font-medium">{team.name}</span>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-all ${
                        multiTeams.find(t => t._id === team._id)
                          ? "bg-white text-purple-600"
                          : "bg-purple-100 text-purple-600"
                      }`}>
                        {multiTeams.find(t => t._id === team._id) ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          "+"
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 🔥 CREATE BUTTON - Full Width */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full xl:w-auto xl:ml-auto bg-gradient-to-r from-emerald-500 via-green-600 to-emerald-700 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200 text-lg flex items-center justify-center mx-auto xl:ml-auto space-x-3 max-w-sm disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Creating Match...</span>
            </>
          ) : (
            <>
              <Play className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span>Create Match</span>
            </>
          )}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default CreateMatchPage;