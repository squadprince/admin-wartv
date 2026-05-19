import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Tournament = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = !!id;

  const [form, setForm] = useState({
    name: "",
    game: "",
    region: "",
    tier: "",
    startTime: "",
    endTime: "",
    status: "upcoming",
    isBettingEnabled: true,
    streamUrl: "",
  });

  const [banner, setBanner] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 FETCH EXISTING DATA (EDIT MODE)
  useEffect(() => {
    if (!isEdit) return;

    const fetchTournament = async () => {
      try {
        const res = await axios.get(`/api/tournament/id/${id}`);
        const t = res.data.data;

        setForm({
          name: t.name,
          game: t.game,
          region: t.region,
          tier: t.tier,
          startTime: t.startTime?.slice(0, 16),
          endTime: t.endTime?.slice(0, 16),
          status: t.status,
          isBettingEnabled: t.isBettingEnabled,
          streamUrl: t.streamUrl || "",
        });

        setPreview(t.banner);
      } catch (err) {
        console.error(err);
        alert("Failed to load tournament");
      }
    };

    fetchTournament();
  }, [id]);

  // INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // IMAGE SELECT
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setBanner(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // ❌ REMOVE IMAGE
  const removeImage = () => {
    setBanner(null);
    setPreview("");
  };

  // SUBMIT (CREATE OR UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(form.startTime) >= new Date(form.endTime)) {
      return alert("End time must be after start time");
    }

    try {
      setLoading(true);

      const data = new FormData();

      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });

      if (banner) {
        data.append("banner", banner);
      }

      if (isEdit) {
        await axios.put(`/api/tournament/${id}`, data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Tournament Updated ✅");
      } else {
        await axios.post(`/api/tournament/create`, data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Tournament Created ✅");
      }

      navigate("/admin");

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error saving tournament");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        {isEdit ? "Edit Tournament" : "Create Tournament"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow space-y-5"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Tournament Name"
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

        <div className="grid grid-cols-2 gap-4">
          <input
            name="region"
            value={form.region}
            onChange={handleChange}
            placeholder="Region"
            className="p-3 border rounded-lg"
          />

          <input
            name="tier"
            value={form.tier}
            onChange={handleChange}
            placeholder="Tier"
            className="p-3 border rounded-lg"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="datetime-local"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="datetime-local"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />
        </div>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
        >
          <option value="upcoming">Upcoming</option>
          <option value="live">Live</option>
          <option value="finished">Finished</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isBettingEnabled"
            checked={form.isBettingEnabled}
            onChange={handleChange}
          />
          Enable Betting
        </label>

        <input
          name="streamUrl"
          value={form.streamUrl}
          onChange={handleChange}
          placeholder="YouTube URL"
          className="w-full p-3 border rounded-lg"
        />

        {/* IMAGE INPUT */}
        {!preview && (
          <input type="file" onChange={handleImage} />
        )}

        {/* IMAGE PREVIEW WITH REMOVE */}
        {preview && (
          <div className="relative w-full h-40">
            <img
              src={preview}
              className="h-40 w-full object-cover rounded-lg"
            />

            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow"
            >
              ✕
            </button>
          </div>
        )}

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg"
        >
          {loading
            ? "Saving..."
            : isEdit
            ? "Update Tournament"
            : "Create Tournament"}
        </button>
      </form>
    </div>
  );
};

export default Tournament;