import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { usersData } from "../data/usersData.js";

import Overview from "../components/tabs/OverviewTab.jsx";
import Bets from "../components/tabs/BetsTab.jsx";
import Transactions from "../components/tabs/TransactionTab.jsx";
import Wallet from "../components/tabs/WalletTab.jsx";
import Security from "../components/tabs/ActivityTab.jsx";

import UserProfileCard from "../components/UserProfileCard.jsx";

const tabs = ["Overview", "Bets", "Transactions", "Wallet", "Security"];

const UserDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Overview");

  // ⚠️ Fix: id can be string, ensure match
  const user = usersData.find((u) => String(u.id) === String(id));

  if (!user) return <p className="p-6">User not found</p>;

  return (
    <div className="p-4 md:p-6 space-y-6">

      {/* 🔥 PROFILE CARD (Reusable Component) */}
      <UserProfileCard user={user} />

      {/* 🔥 TABS */}
      <div className="flex gap-2 flex-wrap bg-white dark:bg-slate-900 p-2 rounded-xl shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 🔥 TAB CONTENT */}
      <div className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-2xl shadow">
        {activeTab === "Overview" && <Overview user={user} />}
        {activeTab === "Bets" && <Bets user={user} />}
        {activeTab === "Transactions" && <Transactions user={user} />}
        {activeTab === "Wallet" && <Wallet user={user} />}
        {activeTab === "Security" && <Security user={user} />}
      </div>

    </div>
  );
};

export default UserDetails;