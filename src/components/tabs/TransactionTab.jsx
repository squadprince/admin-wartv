import React from "react";

const Transactions = ({ user }) => {
  const transactions = user.activity.filter((a) => a.type !== "bet");

  const deposits = transactions.filter((t) => t.type === "deposit");
  const withdrawals = transactions.filter((t) => t.type === "withdrawal");

  return (
    <div className="space-y-6">

      {/* ================= DEPOSITS ================= */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">

        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-green-600">Deposits</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">

            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {deposits.length > 0 ? (
                deposits.map((d, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <td className="px-4 py-3 font-medium text-green-600">
                      + ₹{d.amount}
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-600">
                        Success
                      </span>
                    </td>

                    <td className="px-4 py-3 text-slate-500">
                      {d.date || "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center py-5 text-slate-400">
                    No deposits found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* ================= WITHDRAWALS ================= */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">

        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-red-600">Withdrawals</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">

            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {withdrawals.length > 0 ? (
                withdrawals.map((w, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <td className="px-4 py-3 font-medium text-red-600">
                      - ₹{w.amount}
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-600">
                        Pending
                      </span>
                    </td>

                    <td className="px-4 py-3 text-slate-500">
                      {w.date || "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center py-5 text-slate-400">
                    No withdrawals found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
};

export default Transactions;