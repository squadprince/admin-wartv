import React, { useMemo, useState } from "react";
import StatCard from "../components/Dashbord/StatCard.jsx";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { Users, Target, TrendingUp, AlertTriangle, Activity, Layers, Trophy, Gamepad2, Clock, ArrowDownCircle, ArrowUpCircle, Download,} from "lucide-react";

import {LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,} from "recharts";

const tabs = ["Users", "Betting", "Tournament", "Finance"];

// 🔥 BASE DATA (simulate backend)
const baseData = {
  Users: { total: 12000, active: 8000, fraud: 30 },
  Betting: { total: 30000, active: 1200, markets: 100, matches: 40 },
  Tournament: { total: 80, active: 10 },
  Finance: {
    profit: 200000,
    deposit: 900000,
    withdraw: 600000,
    dp: 70000,
    wp: 30000,
  },
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Users");
  const [filter, setFilter] = useState("7d");

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // =====================================================
  // 🔥 FILTER MULTIPLIER (simulate backend response)
  // =====================================================
  const multiplier = useMemo(() => {
    if (startDate && endDate) return 1.6;
    if (filter === "1d") return 0.5;
    if (filter === "7d") return 1;
    if (filter === "30d") return 2;
    return 1;
  }, [filter, startDate, endDate]);

  // =====================================================
  // 🔥 CARDS DATA
  // =====================================================
  const cards = useMemo(() => {
    const d = baseData[activeTab];

    switch (activeTab) {
      case "Users":
        return [
          { title: "Total Users", value: Math.floor(d.total * multiplier), icon: Users },
          { title: "Active Users", value: Math.floor(d.active * multiplier), icon: Activity },
          { title: "Fraud Users", value: Math.floor(d.fraud * multiplier), icon: AlertTriangle },
        ];

      case "Betting":
        return [
          { title: "Total Bets", value: Math.floor(d.total * multiplier), icon: Target },
          { title: "Active Bets", value: Math.floor(d.active * multiplier), icon: Activity },
          { title: "Active Markets", value: Math.floor(d.markets * multiplier), icon: Layers },
          { title: "Active Matches", value: Math.floor(d.matches * multiplier), icon: Gamepad2 },
        ];

      case "Tournament":
        return [
          { title: "Total Tournament", value: Math.floor(d.total * multiplier), icon: Trophy },
          { title: "Active Tournament", value: Math.floor(d.active * multiplier), icon: Trophy },
        ];

      case "Finance":
        return [
          { title: "Total Profit", value: `₹${Math.floor(d.profit * multiplier)}`, icon: TrendingUp },
          { title: "Deposits", value: `₹${Math.floor(d.deposit * multiplier)}`, icon: ArrowDownCircle },
          { title: "Withdrawals", value: `₹${Math.floor(d.withdraw * multiplier)}`, icon: ArrowUpCircle },
          { title: "Deposit Pending", value: `₹${Math.floor(d.dp * multiplier)}`, icon: Clock },
          { title: "Withdrawal Pending", value: `₹${Math.floor(d.wp * multiplier)}`, icon: Clock },
        ];

      default:
        return [];
    }
  }, [activeTab, multiplier]);

  // =====================================================
  // 📊 CHART DATA
  // =====================================================
  const chartData = useMemo(() => {
    return [
      { name: "Mon", value: 100 * multiplier },
      { name: "Tue", value: 200 * multiplier },
      { name: "Wed", value: 150 * multiplier },
      { name: "Thu", value: 300 * multiplier },
      { name: "Fri", value: 250 * multiplier },
    ];
  }, [multiplier]);

  // =====================================================
  // 📊 EXPORT CSV
  // =====================================================
  const exportToCSV = () => {
    const csv = [
      ["Title", "Value"],
      ...cards.map((c) => [c.title, c.value]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTab}-data.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 px-4 py-6">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4">

        {/* 🔥 TABS */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 🔥 FILTERS */}
        <div className="flex flex-wrap gap-2 items-center relative z-50">

          {/* QUICK FILTER */}
          {["1d", "7d", "30d"].map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                setStartDate(null);
                setEndDate(null);
              }}
              className={`px-3 py-1 text-xs rounded-lg ${
                filter === f
                  ? "bg-purple-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700"
              }`}
            >
              {f === "1d" ? "Today" : f === "7d" ? "7 Days" : "30 Days"}
            </button>
          ))}

          {/* FROM */}
          <DatePicker
            selected={startDate}
            onChange={(date) => {
              setStartDate(date);
              setFilter(null);
            }}
            placeholderText="From"
            popperPlacement="bottom-start"
            portalId="root-portal"
            className="px-3 py-1 rounded-lg border text-sm w-28"
          />

          {/* TO */}
          <DatePicker
            selected={endDate}
            onChange={(date) => {
              setEndDate(date);
              setFilter(null);
            }}
            placeholderText="To"
            popperPlacement="bottom-start"
            portalId="root-portal"
            className="px-3 py-1 rounded-lg border text-sm w-28"
          />

          {/* RESET */}
          <button
            onClick={() => {
              setFilter("7d");
              setStartDate(null);
              setEndDate(null);
            }}
            className="px-3 py-1 text-xs bg-red-500 text-white rounded-lg"
          >
            Reset
          </button>

          {/* EXPORT */}
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-lg text-sm"
          >
            <Download size={14} />
            Export
          </button>

        </div>
      </div>

      {/* ================= CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card, i) => (
          <StatCard key={i} {...card} />
        ))}
      </div>

      {/* ================= CHART ================= */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow">
        <h2 className="text-lg font-semibold mb-4">
          {activeTab} Analytics
        </h2>

        <div className="w-full h-80">
          <ResponsiveContainer>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;