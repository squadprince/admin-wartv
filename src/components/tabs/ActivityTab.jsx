import React, { useState } from "react";

const Security = ({ user }) => {
  const [isBlocked, setIsBlocked] = useState(user.status === "blocked");
  const [walletFrozen, setWalletFrozen] = useState(user.walletFrozen || false);

  return (
    <div className="space-y-6">

      {/* 🔥 USER STATUS CARD */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow border border-slate-200 dark:border-slate-800">
        
        <h3 className="font-semibold text-lg mb-4">User Security Overview</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">

          {/* STATUS */}
          <div>
            <p className="text-slate-500">Account Status</p>
            <p
              className={`font-semibold ${
                isBlocked ? "text-red-500" : "text-green-600"
              }`}
            >
              {isBlocked ? "Blocked" : "Active"}
            </p>
          </div>

          {/* LAST LOGIN */}
          <div>
            <p className="text-slate-500">Last Login</p>
            <p className="font-medium">{user.lastLogin || "12 Sep 2026, 10:45 AM"}</p>
          </div>

          {/* IP */}
          <div>
            <p className="text-slate-500">IP Address</p>
            <p className="font-medium">{user.ip || "192.168.1.1"}</p>
          </div>

          {/* RISK SCORE */}
          <div>
            <p className="text-slate-500">Risk Score</p>
            <p
              className={`font-semibold ${
                user.risk > 70
                  ? "text-red-500"
                  : user.risk > 40
                  ? "text-yellow-500"
                  : "text-green-600"
              }`}
            >
              {user.risk || 35}%
            </p>
          </div>

          {/* WALLET STATUS */}
          <div>
            <p className="text-slate-500">Wallet Status</p>
            <p
              className={`font-semibold ${
                walletFrozen ? "text-red-500" : "text-green-600"
              }`}
            >
              {walletFrozen ? "Frozen" : "Active"}
            </p>
          </div>
        </div>
      </div>

      {/* 🔥 ACTION BUTTONS */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow border border-slate-200 dark:border-slate-800">

        <h3 className="font-semibold text-lg mb-4">Security Actions</h3>

        <div className="flex flex-wrap gap-3">

          {/* BLOCK / UNBLOCK */}
          <button
            onClick={() => setIsBlocked(!isBlocked)}
            className={`px-4 py-2 rounded-lg text-white text-sm ${
              isBlocked
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {isBlocked ? "Unblock User" : "Block User"}
          </button>

          {/* FREEZE WALLET */}
          <button
            onClick={() => setWalletFrozen(!walletFrozen)}
            className={`px-4 py-2 rounded-lg text-white text-sm ${
              walletFrozen
                ? "bg-green-600 hover:bg-green-700"
                : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {walletFrozen ? "Unfreeze Wallet" : "Freeze Wallet"}
          </button>

          {/* RESET PASSWORD */}
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm">
            Reset Password
          </button>

          {/* FORCE LOGOUT */}
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
            Force Logout
          </button>
        </div>
      </div>

      {/* 🔥 WARNING */}
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-xl text-sm text-red-600">
        ⚠️ Actions like blocking user or freezing wallet will immediately restrict access and transactions.
      </div>

    </div>
  );
};

export default Security;