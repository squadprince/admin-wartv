import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

// 🔥 DUMMY DATA
const withdrawalsData = [
  {
    id: "WDR001",
    userId: "u1",
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=1",
    amount: 4000,
    balance: 12000,
    status: "pending",
    date: "2026-04-22",
  },
  {
    id: "WDR002",
    userId: "u1",
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=1",
    amount: 2000,
    balance: 8000,
    status: "approved",
    date: "2026-04-21",
  },
];

const statusFilters = ["all", "pending", "approved", "rejected", "paid"];

const Withdrawals = () => {
  const [data, setData] = useState(withdrawalsData);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [rejectReason, setRejectReason] = useState("");

  const navigate = useNavigate();

  // 🔍 FILTER
  const filteredData = useMemo(() => {
    return data.filter((w) => {
      const matchSearch =
        w.name.toLowerCase().includes(search.toLowerCase()) ||
        w.id.toLowerCase().includes(search.toLowerCase());

      const matchStatus = status === "all" || w.status === status;

      return matchSearch && matchStatus;
    });
  }, [data, search, status]);

  // ✅ ACTIONS
  const handleApprove = (id) => {
    setData((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: "approved" } : w
      )
    );
  };

  const handleReject = (id) => {
    if (!rejectReason) {
      alert("Please enter rejection reason");
      return;
    }

    setData((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, status: "rejected", reason: rejectReason }
          : w
      )
    );

    setRejectReason("");
  };

  const markPaid = (id) => {
    setData((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: "paid" } : w
      )
    );
  };

  return (
    <div className="p-6 space-y-6">

      {/* 🔥 HEADER */}
      <h2 className="text-xl font-bold">Withdrawal Management</h2>

      {/* 🔥 SEARCH + FILTER */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 md:justify-between">

        {/* SEARCH */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search user / withdrawal..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
          />
        </div>

        {/* FILTER */}
        <div className="flex gap-2 flex-wrap">
          {statusFilters.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-3 py-1 text-xs rounded capitalize ${
                status === s
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 🔥 TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">
        <div className="overflow-x-auto">

          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="p-3 text-left">WDR ID</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Date</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((w) => (
                <tr
                  key={w.id}
                  onClick={() => navigate(`/user-detail/${w.userId}`)}
                  className="border-b hover:bg-slate-50 cursor-pointer"
                >

                  {/* ID */}
                  <td className="p-3 font-medium">{w.id}</td>

                  {/* USER */}
                  <td className="p-3 flex items-center gap-2">
                    <img src={w.avatar} className="w-8 h-8 rounded-full" />
                    {w.name}
                  </td>

                  {/* AMOUNT */}
                  <td className="p-3 text-right text-red-500 font-semibold">
                    -₹{w.amount}
                  </td>

                  {/* STATUS */}
                  <td className="p-3 text-center">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        w.status === "approved" || w.status === "paid"
                          ? "bg-green-100 text-green-600"
                          : w.status === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {w.status}
                    </span>
                  </td>

                  {/* DATE */}
                  <td className="p-3 text-center text-slate-500">
                    {w.date}
                  </td>

                  {/* ACTION */}
                  <td
                    className="p-3 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-col gap-2 items-center">

                      {/* PENDING */}
                      {w.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleApprove(w.id)}
                            className="bg-green-600 text-white px-3 py-1 text-xs rounded"
                          >
                            Approve
                          </button>

                          <input
                            type="text"
                            placeholder="Reject reason"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            className="border px-2 py-1 text-xs rounded"
                          />

                          <button
                            onClick={() => handleReject(w.id)}
                            className="bg-red-500 text-white px-3 py-1 text-xs rounded"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {/* APPROVED */}
                      {w.status === "approved" && (
                        <button
                          onClick={() => markPaid(w.id)}
                          className="bg-blue-600 text-white px-3 py-1 text-xs rounded"
                        >
                          Mark Paid
                        </button>
                      )}

                      {/* REJECT REASON */}
                      {w.status === "rejected" && w.reason && (
                        <span className="text-xs text-red-500">
                          {w.reason}
                        </span>
                      )}

                    </div>
                  </td>

                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-6 text-slate-400">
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

export default Withdrawals;