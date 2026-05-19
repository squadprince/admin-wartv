import React, { useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Flame,
} from "lucide-react";

const UserProfileCard = ({ user }) => {
  const [status, setStatus] = useState(user.status);
  const [isFrozen, setIsFrozen] = useState(user.walletFrozen || false);

  // 🔒 BLOCK / UNBLOCK
  const toggleBlock = () => {
    setStatus((prev) => (prev === "active" ? "blocked" : "active"));
  };

  // ❄️ FREEZE / UNFREEZE WALLET
  const toggleFreeze = () => {
    setIsFrozen((prev) => !prev);
  };

  // 🚨 RISK COLOR
  const getRiskColor = () => {
    if (user.riskScore >= 70) return "text-red-500";
    if (user.riskScore >= 40) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow flex flex-col md:flex-row md:items-center md:justify-between gap-6">

      {/* 🔹 LEFT */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={user.avatar}
            alt="user"
            className="w-16 h-16 rounded-full ring-2 ring-blue-500"
          />

          {/* ❄️ Frozen Badge */}
          {isFrozen && (
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white p-1 rounded-full">
              <Snowflake size={12} />
            </span>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {user.name}
          </h2>

          <p className="text-slate-500">{user.email}</p>

          {/* 💰 BALANCE */}
          <p
            className={`font-semibold mt-1 ${
              isFrozen ? "text-blue-500" : "text-green-600"
            }`}
          >
            ₹{user.balance}
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Last Login: {user.lastLogin}
          </p>

          <p className="text-xs text-slate-400">
            IP: {user.ip}
          </p>
        </div>
      </div>

      {/* 🔹 RIGHT */}
      <div className="flex flex-col items-start md:items-end gap-3">

        {/* 🚨 RISK */}
        <div className="flex items-center gap-2">
          {user.riskScore >= 50 ? (
            <ShieldAlert className="text-red-500" size={18} />
          ) : (
            <ShieldCheck className="text-green-500" size={18} />
          )}
          <span className={`text-sm font-semibold ${getRiskColor()}`}>
            Risk: {user.riskScore}%
          </span>
        </div>

        {/* 🔒 STATUS */}
        <span
          className={`px-3 py-1 text-xs rounded-full font-medium ${
            status === "active"
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {status}
        </span>

        {/* ❄️ WALLET STATUS */}
        <span
          className={`px-3 py-1 text-xs rounded-full font-medium ${
            isFrozen
              ? "bg-blue-100 text-blue-600"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {isFrozen ? "Wallet Frozen" : "Wallet Active"}
        </span>

        {/* 🔥 ACTION BUTTONS */}
        <div className="flex gap-2">

          {/* BLOCK */}
          <button
            onClick={toggleBlock}
            className={`px-4 py-2 rounded-xl text-sm font-medium ${
              status === "active"
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-green-500 text-white hover:bg-green-600"
            }`}
          >
            {status === "active" ? "Block" : "Unblock"}
          </button>

          {/* FREEZE */}
          <button
            onClick={toggleFreeze}
            className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1 ${
              isFrozen
                ? "bg-orange-500 text-white hover:bg-orange-600"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isFrozen ? <Flame size={14} /> : <Snowflake size={14} />}
            {isFrozen ? "Unfreeze" : "Freeze"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default UserProfileCard;