import React from "react";
import { NavLink } from "react-router-dom";
import {
  Zap,
  LayoutDashboard,
  Users,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  Target,
  BarChart3,
  Settings,
  History,
  LandPlot,
  ShieldHalf,
  SwatchBook,
} from "lucide-react";

// ✅ MENU CONFIG (WITH STATIC BADGES)
export const sidebarMenu = [
  {
    title: "Main",
    items: [
      {
        name: "Dashboard",
        path: "/",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        name: "Users",
        path: "/user",
        icon: Users,
        badge: 5,
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        name: "Transactions",
        path: "/transactions",
        icon: Wallet,
      },
      {
        name: "Deposits",
        path: "/deposits",
        icon: ArrowDownCircle,
        badge: 5, // 🔥 static
      },
      {
        name: "Withdrawals",
        path: "/withdrawals",
        icon: ArrowUpCircle,
        badge: 2, // 🔥 static
      },
    ],
  },
  {
    title: "Betting",
    items: [
      {
        name: "Bets",
        path: "/bets",
        icon: Target,
      },
      {
        name: "tournament",
        path: "/tournament",
        icon: LandPlot,
      },
      {
        name: "teams/player",
        path: "/teams",
        icon: ShieldHalf,
      },
      {
        name: "Settlement",
        path: "/settlement",
        icon: BarChart3,
      },
      {
        name: "Settlement History",
        path: "/admin/settlements",
        icon: History,
      },
    ],
  },
  {
    title: "match",
    items: [
      {
        name: " creat-match ",
        path: "/creat-match",
        icon: SwatchBook,
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        name: "Settings",
        path: "/settings",
        icon: Settings,
      },
    ],
  },
];

// ✅ SIDEBAR COMPONENT
const Sidebar = () => {
  return (
    <div className="w-64 h-screen transition duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10">
      
      {/* 🔹 LOGO */}
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">
              wartv
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Admin Panel
            </p>
          </div>
        </div>
      </div>

      {/* 🔹 NAVIGATION */}
      <nav className="flex-1 p-4 space-y-4 overflow-y-auto">
        {sidebarMenu.map((section, i) => (
          <div key={i}>
            {/* Section Title */}
            <p className="text-xs uppercase text-slate-400 mb-2 px-2">
              {section.title}
            </p>

            {/* Menu Items */}
            <div className="space-y-1">
              {section.items.map((item, index) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={index}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
                        isActive
                          ? "bg-blue-600 text-white shadow"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`
                    }
                  >
                    {/* LEFT */}
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span className="text-sm font-medium">
                        {item.name}
                      </span>
                    </div>

                    {/* 🔥 ANIMATED BADGE */}
                    {item.badge > 0 && (
                      <div className="relative flex items-center justify-center">
                        
                        {/* Pulse Ring */}
                        <span className="absolute inline-flex h-5 w-5 rounded-full bg-red-400 opacity-75 animate-ping"></span>

                        {/* Badge */}
                        <span className="relative inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-xs font-semibold text-white bg-red-500 rounded-full">
                          {item.badge > 9 ? "9+" : item.badge}
                        </span>
                      </div>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* 🔹 USER PROFILE */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <img
            src="https://i.pravatar.cc/100"
            alt="user"
            className="w-10 h-10 rounded-full ring-2 ring-blue-500"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
              Admin User
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;