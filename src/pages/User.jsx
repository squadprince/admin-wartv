import React, { useState } from "react";
import { usersData } from "../data/usersData";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState(usersData);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // 🔍 SEARCH
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  // 🔒 BLOCK / UNBLOCK
  const toggleBlock = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "blocked" : "active" }
          : u
      )
    );
  };

  return (
    <div className="p-6 space-y-6">

      {/* 🔥 SEARCH */}
      <input
        type="text"
        placeholder="Search users..."
        className="w-full p-3 rounded-xl border"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🔥 TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Balance</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-slate-50 cursor-pointer"
              >
                {/* USER */}
                <td
                  onClick={() => navigate(`/user-detail/${user.id}`)}
                  className="p-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      className="w-10 h-10 rounded-full"
                    />
                    <span>{user.name}</span>
                  </div>
                </td>

                <td className="p-3">{user.email}</td>
                <td className="p-3">₹{user.balance}</td>

                {/* STATUS */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${user.status === "active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                      }`}
                  >
                    {user.status}
                  </span>
                </td>

                {/* ACTION */}
                <td className="p-3">
                  <button
                    onClick={() => toggleBlock(user.id)}
                    className={`px-3 py-1 rounded-lg text-xs ${user.status === "active"
                        ? "bg-red-500 text-white"
                        : "bg-green-500 text-white"
                      }`}
                  >
                    {user.status === "active" ? "Block" : "Unblock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default Users;