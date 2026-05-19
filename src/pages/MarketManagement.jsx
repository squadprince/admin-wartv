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
  RefreshCw 
} from "lucide-react";

const API_BASE = "http://localhost:5000/api"; // Update your API URL

const MarketManagement = () => {
  const [markets, setMarkets] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingMarket, setEditingMarket] = useState(null);
  const [formData, setFormData] = useState({
    matchId: "",
    name: "",
    type: "winner",
    options: [{ name: "", value: 2.0 }, { name: "", value: 2.0 }],
    order: 0,
    status: "open"
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch data on mount
  useEffect(() => {
    fetchMatches();
    fetchMarkets();
  }, []);

  const fetchMatches = async () => {
    try {
      const res = await axios.get(`${API_BASE}/matches`);
      setMatches(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch matches");
    }
  };

  const fetchMarkets = async (matchId = null) => {
    try {
      setLoading(true);
      const url = matchId 
        ? `${API_BASE}/markets/match/${matchId}`
        : `${API_BASE}/markets`;
      const res = await axios.get(url);
      setMarkets(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch markets");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMarket = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        options: formData.options.map(opt => ({
          name: opt.name.trim(),
          value: parseFloat(opt.value)
        }))
      };

      const endpoint = editingMarket 
        ? `${API_BASE}/markets/${editingMarket._id}`
        : `${API_BASE}/markets`;
      
      const method = editingMarket ? axios.put : axios.post;
      
      await method(endpoint, payload);
      setShowCreateModal(false);
      setFormData({ matchId: "", name: "", type: "winner", options: [{ name: "", value: 2.0 }, { name: "", value: 2.0 }], order: 0, status: "open" });
      setEditingMarket(null);
      fetchMarkets();
      alert(editingMarket ? "✅ Market Updated!" : "✅ Market Created!");
    } catch (error) {
      alert("❌ Failed to save market");
    }
  };

  const handleStatusUpdate = async (marketId, status) => {
    try {
      await axios.patch(`${API_BASE}/markets/${marketId}/status`, { status });
      fetchMarkets();
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const handleSettleMarket = async (marketId, winningOption) => {
    if (!confirm(`Settle ${winningOption} as winner?`)) return;
    
    try {
      await axios.patch(`${API_BASE}/markets/${marketId}/settle`, { winningOption });
      fetchMarkets();
      alert("✅ Market Settled!");
    } catch (error) {
      alert("Failed to settle market");
    }
  };

  const filteredMarkets = markets.filter(market =>
    market.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    market.options.some(opt => opt.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* 🔥 HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            <TrendingUp className="inline h-16 w-16 mr-4 text-indigo-500 -mt-1" />
            Market Management
          </h1>
          <p className="text-xl text-slate-600 mt-2">Create, manage, and settle betting markets</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all group"
          >
            <Plus className="h-5 w-5 group-hover:scale-110 transition-transform" />
            <span>Create Market</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => fetchMarkets()}
            className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-slate-500 to-slate-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <RefreshCw className="h-5 w-5 animate-spin" />
            <span>Refresh</span>
          </motion.button>
        </div>
      </div>

      {/* 🔥 FILTERS & SEARCH */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-200/50 p-6"
      >
        <div className="flex flex-col lg:flex-row gap-4 items-center lg:items-end">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search markets or options..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm transition-all placeholder-slate-400"
            />
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-slate-500">
            <Filter className="h-4 w-4" />
            <span>{filteredMarkets.length} Markets</span>
          </div>
          
          <select
            onChange={(e) => fetchMarkets(e.target.value || null)}
            className="px-4 py-3 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm"
          >
            <option value="">All Matches</option>
            {matches.map((match) => (
              <option key={match._id} value={match._id}>{match.name}</option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* 🔥 MARKETS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <motion.div
            className="col-span-full flex items-center justify-center py-20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex flex-col items-center space-y-4 text-slate-500">
              <Loader2 className="h-12 w-12 animate-spin" />
              <span className="text-xl font-medium">Loading Markets...</span>
            </div>
          </motion.div>
        ) : filteredMarkets.length === 0 ? (
          <motion.div
            className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-white/50 backdrop-blur-xl rounded-3xl border-2 border-dashed border-slate-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <DollarSign className="h-24 w-24 text-slate-400 mb-6" />
            <h3 className="text-2xl font-bold text-slate-700 mb-2">No Markets Found</h3>
            <p className="text-slate-500 mb-8 max-w-md">
              Create your first betting market or adjust your search filters
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center space-x-3"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus className="h-5 w-5" />
              <span>Create First Market</span>
            </motion.button>
          </motion.div>
        ) : (
              <>
          {filteredMarkets.map((market) => (
            <motion.div
              key={market._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/50 hover:shadow-3xl hover:border-indigo-300/50 transition-all group overflow-hidden"
            >
              {/* MARKET HEADER */}
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4 text-white">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black">{market.name}</h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                    market.status === "open" ? "bg-emerald-500/20" :
                    market.status === "suspended" ? "bg-amber-500/20" :
                    market.status === "settled" ? "bg-slate-500/20" : "bg-slate-500/20"
                  }`}>
                    {market.status?.toUpperCase()}
                  </div>
                </div>
                <p className="text-indigo-100 text-sm opacity-90">{market.type}</p>
              </div>

              {/* OPTIONS */}
              <div className="p-6 space-y-4">
                {market.options.map((option, index) => (
                  <motion.div
                    key={option._id || index}
                    className="group flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => handleSettleMarket(market._id, option.name)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-sm">
                          {option.name.split(' ')[0][0]}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{option.name}</h4>
                        <div className="text-sm text-slate-500 flex items-center space-x-2">
                          <DollarSign className="h-3 w-3" />
                          <span>{option.value}x</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-all">
                      {market.status === "open" && (
                        <div className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                          SETTLE
                        </div>
                      )}
                      <TrendingUp className="h-5 w-5 text-indigo-500" />
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* ACTIONS */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-200/50 space-y-2">
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 0.95 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setEditingMarket(market);
                      setFormData({
                        matchId: market.matchId,
                        name: market.name,
                        type: market.type,
                        options: market.options.map(o => ({ name: o.name, value: o.value })),
                        order: market.order,
                        status: market.status
                      });
                      setShowCreateModal(true);
                    }}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 text-sm font-bold bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>Edit</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 0.95 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleStatusUpdate(market._id, market.status === "open" ? "suspended" : "open")}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 text-sm font-bold rounded-xl shadow-lg transition-all ${
                      market.status === "open"
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:shadow-orange-500/25"
                        : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-emerald-500/25"
                    }`}
                  >
                    {market.status === "open" ? (
                      <>
                        <Pause className="h-4 w-4" />
                        <span>Suspend</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        <span>Open</span>
                      </>
                      
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
           </>   
        )}
      </div>

      {/* 🔥 CREATE/EDIT MODAL */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {editingMarket ? "Edit Market" : "Create Market"}
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowCreateModal(false)}
                    className="p-2 hover:bg-slate-100 rounded-xl transition-all"
                  >
                    <XCircle className="h-6 w-6 text-slate-500" />
                  </motion.button>
                </div>
              </div>

              <div className="p-8 overflow-y-auto max-h-[70vh]">
                <form onSubmit={handleCreateMarket} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Match *
                      </label>
                      <select
                        value={formData.matchId}
                        onChange={(e) => setFormData({ ...formData, matchId: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        required
                      >
                        <option value="">Select Match</option>
                        {matches.map((match) => (
                          <option key={match._id} value={match._id}>{match.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Market Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Match Winner / Top Killer"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Market Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    >
                      <option value="winner">Match Winner</option>
                      <option value="top_killer">Top Killer</option>
                      <option value="mvp">MVP</option>
                      <option value="total_kills">Total Kills</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Options * (Name + Odds)
                    </label>
                    <div className="space-y-3">
                      {formData.options.map((option, index) => (
                        <div key={index} className="flex gap-3 items-end">
                          <input
                            type="text"
                            placeholder={`Option ${index + 1} Name`}
                            value={option.name}
                            onChange={(e) => {
                              const newOptions = [...formData.options];
                              newOptions[index].name = e.target.value;
                              setFormData({ ...formData, options: newOptions });
                            }}
                            className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            required
                          />
                          <input
                            type="number"
                            step="0.01"
                            min="1.01"
                            placeholder="2.00"
                            value={option.value}
                            onChange={(e) => {
                              const newOptions = [...formData.options];
                              newOptions[index].value = parseFloat(e.target.value);
                              setFormData({ ...formData, options: newOptions });
                            }}
                            className="w-28 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                          />
                          {formData.options.length > 2 && (
                            <button
                              type="button"
                              onClick={() => {
                                const newOptions = formData.options.filter((_, i) => i !== index);
                                setFormData({ ...formData, options: newOptions });
                              }}
                              className="p-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                            >
                              <XCircle className="h-5 w-5" />
                            </button>
                          )}
                        </div>
                      ))}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        type="button"
                        onClick={() => setFormData({
                          ...formData,
                          options: [...formData.options, { name: "", value: 2.0 }]
                        })}
                        className="flex items-center space-x-2 px-4 py-3 text-indigo-600 font-semibold bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-all"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add Option</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Order</label>
                      <input
                        type="number"
                        value={formData.order}
                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      >
                        <option value="open">Open</option>
                        <option value="suspended">Suspended</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white font-black py-5 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all uppercase text-lg flex items-center justify-center space-x-3"
                  >
                    <DollarSign className="h-6 w-6" />
                    <span>{editingMarket ? "Update Market" : "Create Market"}</span>
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MarketManagement;