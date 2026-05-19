import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Teams = ({ tournamentId }) => {
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState({
    name: "",
    game: "",
    region: "",
  });

  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState("");
  const [editingId, setEditingId] = useState(null);

  // 🔥 FETCH TEAMS
  const fetchTeams = async () => {
    try {
      const res = await axios.get(
        `/api/team?tournamentId=${tournamentId}`
      );
      setTeams(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      console.error(err);
      setTeams([]);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [tournamentId]);

  // INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // LOGO
  const handleLogo = (e) => {
    const file = e.target.files[0];
    setLogo(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const removeLogo = () => {
    setLogo(null);
    setPreview("");
  };

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("game", form.game);
      data.append("region", form.region);
      data.append("tournamentId", tournamentId);

      if (logo) data.append("logo", logo);

      if (editingId) {
        await axios.put(`/api/team/${editingId}`, data);
      } else {
        await axios.post(`/api/team/create`, data);
      }

      setForm({ name: "", game: "", region: "" });
      setLogo(null);
      setPreview("");
      setEditingId(null);

      fetchTeams();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error");
    }
  };

  // EDIT
  const handleEdit = (team) => {
    setEditingId(team._id);
    setForm({
      name: team.name,
      game: team.game,
      region: team.region || "",
    });
    setPreview(team.logo || "");
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this team?")) return;

    try {
      await axios.delete(`/api/team/${id}`);
      fetchTeams();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Team Admin Panel</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl shadow mb-8 space-y-4"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Team Name"
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          name="game"
          value={form.game}
          onChange={handleChange}
          placeholder="Game"
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          name="region"
          value={form.region}
          onChange={handleChange}
          placeholder="Region"
          className="w-full p-3 border rounded-lg"
        />

        <input type="file" onChange={handleLogo} />

        {preview && (
          <div className="relative w-40">
            <img
              src={preview}
              className="w-40 h-40 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={removeLogo}
              className="absolute top-1 right-1 bg-red-600 text-white px-2 rounded-full"
            >
              ✕
            </button>
          </div>
        )}

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          {editingId ? "Update Team" : "Create Team"}
        </button>
      </form>

      {/* TEAM LIST */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Teams List</h3>

        {teams.length > 0 ? (
          teams.map((team) => (
            <div
              key={team._id}
              onClick={() => navigate(`/admin/players/${team._id}`)}
              className="flex items-center justify-between border p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition mb-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={team.logo || "https://via.placeholder.com/100"}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold">{team.name}</p>
                  <p className="text-sm text-gray-500">
                    {team.game} • {team.region}
                  </p>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(team);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(team._id);
                  }}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No teams found</p>
        )}
      </div>
    </div>
  );
};

export default Teams;