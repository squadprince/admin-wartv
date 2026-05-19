import React from "react";

const StatCard = ({
  title,
  value,
  icon: Icon,
  change,
  changeType = "positive", // "positive" | "negative"
}) => {
  return (
    <div className="relative p-5 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 group overflow-hidden">
      
      {/* 🔥 Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all" />

      {/* CONTENT */}
      <div className="relative z-10 flex justify-between items-center">
        
        {/* LEFT */}
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">
            {value}
          </h2>

          {/* CHANGE */}
          {change && (
            <p
              className={`text-xs mt-2 font-medium ${
                changeType === "positive"
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {changeType === "positive" ? "▲" : "▼"} {change}
            </p>
          )}
        </div>

        {/* ICON */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;