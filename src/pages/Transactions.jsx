import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

// 🔥 DUMMY DATA (ADD userId)
const transactionsData = [
  { id: "TXN001", user: "Alex Johnson", userId: "1", type: "deposit", amount: 5000, status: "completed", date: "2026-09-12" },
  { id: "TXN002", user: "John Doe", userId: "2", type: "withdrawal", amount: 2000, status: "pending", date: "2026-09-12" },
  { id: "TXN003", user: "Alex Johnson", userId: "1", type: "bet", amount: 1000, status: "lost", market: "Match Winner", date: "2026-09-11" },
  { id: "TXN004", user: "Alex Johnson", userId: "1", type: "win", amount: 1800, status: "won", market: "Match Winner", date: "2026-09-11" },
  { id: "TXN005", user: "Admin", userId: "0", type: "adjustment", amount: 300, status: "completed", date: "2026-09-10" },
];

const typeFilters = ["all", "deposit", "withdrawal", "bet", "win", "adjustment"];
const statusFilters = ["all", "completed", "pending", "won", "lost"];

const Transactions = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // 🔍 FILTER
  const filteredData = useMemo(() => {
    return transactionsData.filter((t) => {
      const matchSearch =
        t.user.toLowerCase().includes(search.toLowerCase()) ||
        t.id.toLowerCase().includes(search.toLowerCase());

      const matchType = typeFilter === "all" || t.type === typeFilter;
      const matchStatus = statusFilter === "all" || t.status === statusFilter;

      return matchSearch && matchType && matchStatus;
    });
  }, [search, typeFilter, statusFilter]);

  // 📊 SUMMARY
  const stats = useMemo(() => {
    let deposit = 0, withdraw = 0, profit = 0;

    transactionsData.forEach((t) => {
      if (t.type === "deposit") deposit += t.amount;
      if (t.type === "withdrawal") withdraw += t.amount;
      if (t.type === "bet") profit += t.amount;
      if (t.type === "win") profit -= t.amount;
    });

    return { total: transactionsData.length, deposit, withdraw, profit };
  }, []);

  const handleAction = (id, action) => {
    console.log(action, id);
  };

  return (
    <div className="p-6 space-y-6">

      {/* 🔥 STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat title="Total TXN" value={stats.total} />
        <Stat title="Deposits" value={`₹${stats.deposit}`} green />
        <Stat title="Withdrawals" value={`₹${stats.withdraw}`} red />
        <Stat title="Profit" value={`₹${stats.profit}`} />
      </div>

      {/* 🔥 FILTER BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">

        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search user / txn..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-3 w-full">
          <div className="flex flex-wrap gap-2">
            {typeFilters.map((f) => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={`px-3 py-1 text-xs rounded-lg capitalize ${
                  typeFilter === f ? "bg-blue-600 text-white" : "bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {statusFilters.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 text-xs rounded-lg capitalize ${
                  statusFilter === s ? "bg-purple-600 text-white" : "bg-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 🔥 TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">

        <div className="max-h-[500px] overflow-y-auto">
          <table className="w-full text-sm">

            <thead className="bg-slate-100 dark:bg-slate-800 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left">Txn ID</th>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Date</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => navigate(`/user-detail/:id${t.userId}`)}
                  className="border-b hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition"
                >

                  <td className="px-4 py-3 font-medium">{t.id}</td>

                  <td className="px-4 py-3 font-medium text-blue-600">
                    {t.user}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="capitalize">{t.type}</span>
                      {t.market && (
                        <span className="text-xs text-slate-400">
                          {t.market}
                        </span>
                      )}
                    </div>
                  </td>

                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      t.type === "withdrawal" || t.type === "bet"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    ₹{t.amount}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        t.status === "completed" || t.status === "won"
                          ? "bg-green-100 text-green-600"
                          : t.status === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-center text-slate-500">
                    {t.date}
                  </td>

                  {/* ACTIONS */}
                  <td
                    className="px-4 py-3 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {t.status === "pending" && (
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleAction(t.id, "approve")}
                          className="px-2 py-1 text-xs bg-green-600 text-white rounded"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleAction(t.id, "reject")}
                          className="px-2 py-1 text-xs bg-red-500 text-white rounded"
                        >
                          Reject
                        </button>
                      </div>
                    )}

                    {t.type === "withdrawal" && t.status === "completed" && (
                      <button
                        onClick={() => handleAction(t.id, "paid")}
                        className="px-2 py-1 text-xs bg-blue-600 text-white rounded"
                      >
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

// 🔹 STAT
const Stat = ({ title, value, green, red }) => (
  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow">
    <p className="text-xs text-slate-500">{title}</p>
    <p className={`text-lg font-bold ${green ? "text-green-600" : red ? "text-red-500" : ""}`}>
      {value}
    </p>
  </div>
);

export default Transactions;