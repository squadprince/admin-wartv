import React, { useState } from "react";

const Wallet = ({ user }) => {
  const [balance, setBalance] = useState(user.balance);

  const transactions = user.activity.filter(
    (a) => a.type === "deposit" || a.type === "withdrawal"
  );

  // 💰 ADD BALANCE
  const addBalance = () => {
    const amount = prompt("Enter amount to add:");
    if (!amount) return;
    setBalance((prev) => prev + Number(amount));
  };

  // 💸 DEDUCT BALANCE
  const deductBalance = () => {
    const amount = prompt("Enter amount to deduct:");
    if (!amount) return;
    setBalance((prev) => prev - Number(amount));
  };

  return (
    <div className="space-y-6">

      {/* ================= BALANCE CARD ================= */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h3 className="text-lg font-semibold">Wallet Balance</h3>
          <p className="text-2xl font-bold text-green-600 mt-1">
            ₹{balance}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={addBalance}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm"
          >
            Add Balance
          </button>

          <button
            onClick={deductBalance}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-sm"
          >
            Deduct Balance
          </button>
        </div>
      </div>

      {/* ================= TRANSACTION TABLE ================= */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">

        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold">Wallet Transactions</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">

            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((t, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {/* TYPE */}
                  <td className="px-4 py-3 capitalize">
                    {t.type}
                  </td>

                  {/* AMOUNT */}
                  <td
                    className={`px-4 py-3 font-medium ${
                      t.type === "deposit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {t.type === "deposit" ? "+" : "-"} ₹{t.amount}
                  </td>

                  {/* STATUS */}
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        t.status === "approved"
                          ? "bg-green-100 text-green-600"
                          : t.status === "rejected"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {t.status || "pending"}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-4 py-3 flex gap-2">

                    {/* APPROVE */}
                    <button className="px-2 py-1 text-xs bg-green-500 text-white rounded">
                      Approve
                    </button>

                    {/* REJECT */}
                    <button className="px-2 py-1 text-xs bg-red-500 text-white rounded">
                      Reject
                    </button>

                    {/* MARK AS PAID (only for withdrawal) */}
                    {t.type === "withdrawal" && (
                      <button className="px-2 py-1 text-xs bg-blue-600 text-white rounded">
                        Mark Paid
                      </button>
                    )}

                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
};

export default Wallet;