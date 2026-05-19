import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  BarChart3,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  TrendingDown,
  Pause,
  RefreshCw,
  Zap,
  DollarSign,
  Percent,
  AlertCircle,
} from "lucide-react";

const API_BASE = "http://localhost:5000/api";
const OddsControl = () => {
 const [auto, setAuto] = useState(true);
  const [markets, setMarkets] = useState([]);
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [marketStats, setMarketStats] = useState({
    totalVolume: 0,
    avgOdds: 0,
    maxExposure: 0,
    currentExposure: 0
  });

  // Fetch markets & risk data
  useEffect(() => {
    fetchMarkets();
  }, []);

  const fetchMarkets = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/markets`);
      setMarkets(response.data.data || []);
      if (response.data.data[0]) {
        setSelectedMarket(response.data.data[0]);
        fetchMarketStats(response.data.data[0]._id);
      }
    } catch (error) {
      console.error("Failed to fetch markets:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMarketStats = async (marketId) => {
    try {
      const response = await axios.get(`${API_BASE}/markets/${marketId}/risk`);
      const risk = response.data;
      setMarketStats({
        totalVolume: risk.totalExposure || 0,
        avgOdds: 2.0, // Calculate from options
        maxExposure: risk.maxAllowedExposure || 0,
        currentExposure: risk.totalExposure || 0
      });
    } catch (error) {
      console.error("Failed to fetch market stats:", error);
    }
  };

  const handleToggleAuto = async () => {
    setAuto(!auto);
    // Call your backend toggle endpoint
    try {
      await axios.post(`${API_BASE}/markets/${selectedMarket?._id}/toggle-auto`, {
        auto: !auto
      });
    } catch (error) {
      console.error("Failed to toggle auto mode");
    }
  };

  const handleFreezeMarket = async () => {
    if (!selectedMarket) return;
    
    try {
      await axios.post(`${API_BASE}/markets/${selectedMarket._id}/freeze`, {
        duration: 5000,
        reason: "admin"
      });
      
      // Show success feedback
      alert("🧊 Market frozen for 5 seconds");
      fetchMarkets(); // Refresh data
    } catch (error) {
      console.error("Failed to freeze market");
    }
  };

  const handleRefreshOdds = async () => {
    if (!selectedMarket) return;
    
    try {
      await axios.post(`${API_BASE}/markets/${selectedMarket._id}/refresh-odds`);
      fetchMarketStats(selectedMarket._id);
      alert("🔄 Odds refreshed successfully");
    } catch (error) {
      console.error("Failed to refresh odds");
    }
  };

  const handleOddsChange = async (optionIndex, newOdds) => {
    if (!selectedMarket || auto) return;
    
    try {
      const updatedOptions = [...selectedMarket.options];
      updatedOptions[optionIndex].value = parseFloat(newOdds);
      
      await axios.put(`${API_BASE}/markets/${selectedMarket._id}`, {
        options: updatedOptions
      });
      
      fetchMarketStats(selectedMarket._id);
    } catch (error) {
      console.error("Failed to update odds");
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center h-64"
      >
        <div className="flex items-center space-x-3 text-slate-500">
          <RefreshCw className="h-8 w-8 animate-spin" />
          <span>Loading markets...</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* 🔥 PAGE HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 bg-clip-text text-transparent">
            <BarChart3 className="inline h-12 w-12 mr-4 text-emerald-500 -mt-1" />
            Odds Control
          </h2>
          <p className="text-slate-600 mt-2">Real-time betting market management</p>
        </div>
        
        {/* MODE INDICATOR */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center space-x-3 p-3 bg-slate-100/50 rounded-2xl backdrop-blur-sm border border-slate-200 cursor-pointer hover:shadow-md transition-all"
          onClick={handleToggleAuto}
        >
          <div className={`p-2 rounded-xl transition-all ${
            auto 
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" 
              : "bg-slate-200 text-slate-700 hover:bg-slate-300"
          }`}>
            {auto ? <Zap className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
          </div>
          <div>
            <div className={`text-sm font-medium px-3 py-1 rounded-full ${
              auto 
                ? "bg-emerald-100 text-emerald-800" 
                : "bg-slate-200 text-slate-700"
            }`}>
              {auto ? "AUTO MODE" : "MANUAL MODE"}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {auto ? "AI adjusting odds" : "Manual control active"}
            </p>
          </div>
        </motion.div>
      </div>

      {/* 🔥 MARKET SELECTION */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50"
      >
        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
          {markets.map((market) => (
            <motion.button
              key={market._id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedMarket(market);
                fetchMarketStats(market._id);
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${
                selectedMarket?._id === market._id
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md"
              }`}
            >
              <span className="text-sm">{market.name}</span>
              {selectedMarket?._id === market._id && (
                <CheckCircle2 className="h-4 w-4" />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {selectedMarket ? (
        <>
          {/* 🔥 MAIN CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* 🔥 MARKET OPTIONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/50 p-8"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                <DollarSign className="h-8 w-8 mr-3 text-emerald-500" />
                {selectedMarket.name}
              </h3>

              <AnimatePresence mode="popLayout">
                {selectedMarket.options.map((option, index) => (
                  <motion.div
                    key={`${option.name}-${index}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    layout
                    className="group"
                  >
                    <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-2xl p-6 mb-6 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all hover:-translate-y-1">
                      
                      {/* TEAM NAME & STATUS */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">
                              {option.name.split(' ')[1]?.[0] || 'T'}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-bold text-xl text-slate-900">{option.name}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                                Live
                              </div>
                              <div className="text-xs text-slate-500">
                                Volume: ₹{(option.exposure || 0).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* EXPOSURE RISK */}
                        <div className={`p-3 rounded-2xl shadow-lg text-sm font-bold ${
                          marketStats.currentExposure > marketStats.maxExposure * 0.8
                            ? "bg-rose-100 border-2 border-rose-200 text-rose-800 animate-pulse"
                            : "bg-emerald-100 border-2 border-emerald-200 text-emerald-800"
                        }`}>
                          <AlertCircle className="h-4 w-4 inline mr-1" />
                          {((marketStats.currentExposure / marketStats.maxExposure) * 100).toFixed(0)}%
                        </div>
                      </div>

                      {/* ODDS DISPLAY */}
                      <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-200">
                        <div className="text-4xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text">
                          {option.value || option.odds}
                          <span className="text-xl font-normal text-slate-500 ml-2">x</span>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-emerald-600">
                            ₹{((option.value || option.odds) * 1000).toFixed(0)}
                          </div>
                          <div className="text-xs text-slate-500">Max Payout</div>
                        </div>
                      </div>

                      {/* 🔥 MANUAL CONTROLS */}
                      {!auto && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          className="space-y-4"
                        >
                          {/* ODDS SLIDER */}
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                              <Percent className="h-4 w-4 mr-2 text-orange-500" />
                              Manual Odds Control
                            </label>
                            <div className="relative">
                              <input
                                type="range"
                                min="1.01"
                                max="20.0"
                                step="0.01"
                                value={option.value || option.odds}
                                onChange={(e) => handleOddsChange(index, e.target.value)}
                                className="w-full h-2 bg-gradient-to-r from-slate-200 to-slate-300 rounded-lg appearance-none cursor-pointer accent-orange-500 hover:accent-orange-600 shadow-sm"
                              />
                              <div className="flex justify-between text-xs text-slate-500 mt-2">
                                <span>1.0x</span>
                                <span>10.0x</span>
                                <span>20.0x</span>
                              </div>
                            </div>
                          </div>

                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleOddsChange(index, option.value || option.odds)}
                            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                          >
                            <Zap className="h-4 w-4" />
                            <span>Apply Odds</span>
                          </motion.button>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* 🔥 MARKET CONTROLS & STATS */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/50 p-8 space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                  <ToggleRight className="h-6 w-6 mr-2 text-slate-600" />
                  Market Controls
                </h3>

                {/* EXPOSURE GAUGE */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-slate-700">Risk Exposure</span>
                    <span className="text-sm font-bold text-slate-900">
                      {((marketStats.currentExposure / marketStats.maxExposure) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ 
                        width: `${Math.min((marketStats.currentExposure / marketStats.maxExposure) * 100, 100)}%`
                      }}
                      className="bg-gradient-to-r from-emerald-500 to-orange-500 h-3 rounded-full shadow-lg transition-all duration-1000"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>₹0</span>
                    <span>Max: ₹{marketStats.maxAllowedExposure?.toLocaleString()}</span>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleFreezeMarket}
                    disabled={!selectedMarket}
                    className="w-full flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Pause className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                    <span>Freeze Market</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleRefreshOdds}
                    disabled={!selectedMarket || auto}
                    className="w-full flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className="h-5 w-5 group-hover:rotate-180 transition-transform duration-700" />
                    <span>Refresh Odds</span>
                  </motion.button>
                </div>

                {/* LIVE STATS */}
                <div className="grid grid-cols-2 gap-6 p-6 bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-2xl border border-emerald-100">
                  <div className="text-center">
                    <div className="text-3xl font-black text-emerald-700 mb-1">
                      ₹{marketStats.totalVolume?.toLocaleString() || 0}
                    </div>
                    <div className="text-xs text-slate-600 uppercase tracking-wide font-medium">
                      Total Volume
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-blue-700 mb-1">
                      {marketStats.avgOdds?.toFixed(1) || 2.0}
                    </div>
                    <div className="text-xs text-slate-600 uppercase tracking-wide font-medium">
                      Avg Odds
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="col-span-full flex flex-col items-center justify-center h-64 text-center bg-white/50 backdrop-blur-xl rounded-3xl border-2 border-dashed border-slate-300"
        >
          <DollarSign className="h-16 w-16 text-slate-400 mb-4" />
          <h3 className="text-2xl font-bold text-slate-600 mb-2">No Markets Found</h3>
          <p className="text-slate-500 mb-6">Create a match first to manage odds</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Go to Matches
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default OddsControl;