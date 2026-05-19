import React from "react";

const Bets = ({ user }) => {
  const bets = user.activity.filter((a) => a.type === "bet");

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">

      {/* 🔥 HEADER */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-800 dark:text-white">
          Bet History
        </h3>
      </div>

      {/* 🔥 TABLE WRAPPER (SCROLL FIX) */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">

          {/* HEADER */}
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Market</th>
              <th className="px-4 py-3 text-left font-medium">Tournament</th>
              <th className="px-4 py-3 text-left font-medium">Amount</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {bets.length > 0 ? (
              bets.map((bet, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  <td className="px-4 py-3">{bet.market}</td>
                  <td className="px-4 py-3">{bet.tournament}</td>
                  <td className="px-4 py-3 font-medium">₹{bet.amount}</td>

                  {/* 🔥 STATUS BADGE */}
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        bet.status === "won"
                          ? "bg-green-100 text-green-600"
                          : bet.status === "lost"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {bet.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-slate-400"
                >
                  No bets found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Bets;