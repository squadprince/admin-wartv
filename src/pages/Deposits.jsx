import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

// 🔥 DUMMY DATA
const depositsData = [
  {
    id: "DEP001",
    userId: "u1",
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=1",
    balance: 12000,
    amount: 5000,
    status: "pending",
    method: "UPI",
    date: "2026-04-22",
    proof: "https://via.placeholder.com/300",
  },
  {
    id: "DEP002",
    userId: "u1",
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=1",
    balance: 12000,
    amount: 3000,
    status: "completed",
    method: "Bank Transfer",
    date: "2026-04-21",
    proof: "https://via.placeholder.com/300",
  },
];

const statusFilters = ["all", "pending", "completed", "rejected"];
const dateFilters = ["all", "today", "7d"];

const Deposits = () => {
  const [data, setData] = useState(depositsData);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [selected, setSelected] = useState([]);
  const [previewImage, setPreviewImage] = useState(null); // 🔥 NEW

  const navigate = useNavigate();

  // 🔍 FILTER LOGIC
  const filteredData = useMemo(() => {
    return data.filter((d) => {
      const matchSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.id.toLowerCase().includes(search.toLowerCase());

      const matchStatus = status === "all" || d.status === status;

      const now = new Date();
      const txnDate = new Date(d.date);

      let matchDate = true;
      if (dateFilter === "today") {
        matchDate = txnDate.toDateString() === now.toDateString();
      } else if (dateFilter === "7d") {
        const diff = (now - txnDate) / (1000 * 60 * 60 * 24);
        matchDate = diff <= 7;
      }

      return matchSearch && matchStatus && matchDate;
    });
  }, [data, search, status, dateFilter]);

  // 📊 SUMMARY
  const stats = useMemo(() => {
    let total = 0, pending = 0, completed = 0;

    data.forEach((d) => {
      total += d.amount;
      if (d.status === "pending") pending += d.amount;
      if (d.status === "completed") completed += d.amount;
    });

    return { total, pending, completed };
  }, [data]);

  // ✅ ACTIONS
  const handleAction = (id, action) => {
    setData((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, status: action === "approve" ? "completed" : "rejected" }
          : d
      )
    );
  };

  const updateBalance = (userId, amount) => {
    setData((prev) =>
      prev.map((d) =>
        d.userId === userId
          ? { ...d, balance: d.balance + amount }
          : d
      )
    );
  };

  // ✅ BULK APPROVE
  const bulkApprove = () => {
    setData((prev) =>
      prev.map((d) =>
        selected.includes(d.id)
          ? { ...d, status: "completed" }
          : d
      )
    );
    setSelected([]);
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="p-6 space-y-6">

      {/* 🔥 STATS */}
      <div className="grid grid-cols-3 gap-4">
        <Stat title="Total Deposits" value={`₹${stats.total}`} />
        <Stat title="Pending" value={`₹${stats.pending}`} yellow />
        <Stat title="Completed" value={`₹${stats.completed}`} green />
      </div>

      {/* 🔥 FILTER BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 md:justify-between">

        {/* SEARCH */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* STATUS */}
        <div className="flex gap-2 flex-wrap">
          {statusFilters.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-3 py-1 text-xs rounded ${
                status === s ? "bg-blue-600 text-white" : "bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* DATE */}
        <div className="flex gap-2">
          {dateFilters.map((d) => (
            <button
              key={d}
              onClick={() => setDateFilter(d)}
              className={`px-3 py-1 text-xs rounded ${
                dateFilter === d ? "bg-purple-600 text-white" : "bg-slate-200"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* BULK */}
        {selected.length > 0 && (
          <button
            onClick={bulkApprove}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
          >
            Approve Selected ({selected.length})
          </button>
        )}
      </div>

      {/* 🔥 TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden">
        <div className="overflow-x-auto">

          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="p-3"></th>
                <th className="p-3 text-left">Txn</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-center">Proof</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((d) => (
                <tr
                  key={d.id}
                  onClick={() => navigate(`/user-detail/${d.userId}`)}
                  className="border-b hover:bg-slate-50 cursor-pointer"
                >

                  {/* CHECKBOX */}
                  <td onClick={(e) => e.stopPropagation()} className="p-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(d.id)}
                      onChange={() => toggleSelect(d.id)}
                    />
                  </td>

                  <td className="p-3">{d.id}</td>

                  <td className="p-3 flex items-center gap-2">
                    <img src={d.avatar} className="w-8 h-8 rounded-full" />
                    {d.name}
                  </td>

                  <td className="p-3 text-right text-green-600 font-semibold">
                    +₹{d.amount}
                  </td>

                  {/* 🔥 PROOF CLICK */}
                  <td
                    className="p-3 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={d.proof}
                      onClick={() => setPreviewImage(d.proof)}
                      className="w-10 h-10 rounded object-cover mx-auto cursor-pointer hover:scale-110 transition"
                    />
                  </td>

                  <td className="p-3 text-center">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        d.status === "completed"
                          ? "bg-green-100 text-green-600"
                          : d.status === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {d.status}
                    </span>
                  </td>

                  <td
                    className="p-3 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {d.status === "pending" && (
                      <>
                        <button
                          onClick={() => {
                            handleAction(d.id, "approve");
                            updateBalance(d.userId, d.amount);
                          }}
                          className="bg-green-600 text-white px-2 py-1 text-xs rounded mr-2"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleAction(d.id, "reject")}
                          className="bg-red-500 text-white px-2 py-1 text-xs rounded"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>

      {/* 🔥 IMAGE PREVIEW MODAL */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="relative bg-white dark:bg-slate-900 p-4 rounded-xl max-w-3xl w-full">

            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded"
            >
              ✕
            </button>

            <img
              src={previewImage}
              className="w-full max-h-[80vh] object-contain rounded"
            />
          </div>
        </div>
      )}

    </div>
  );
};

// 🔹 STAT
const Stat = ({ title, value, green, yellow }) => (
  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow">
    <p className="text-xs text-slate-500">{title}</p>
    <p
      className={`text-lg font-bold ${
        green ? "text-green-600" : yellow ? "text-yellow-600" : ""
      }`}
    >
      {value}
    </p>
  </div>
);

export default Deposits;