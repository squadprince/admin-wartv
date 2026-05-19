import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Typography,
  Avatar,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const roles = ["IGL", "Sniper", "Support", "Entry", "Coach"];

const Players = () => {
  const { teamId } = useParams();
  const navigate = useNavigate();

  const [players, setPlayers] = useState([]);
  const [form, setForm] = useState({ name: "", role: "" });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [editingId, setEditingId] = useState(null);

  // FETCH PLAYERS
  const fetchPlayers = async () => {
    try {
      const res = await axios.get(`/api/player?teamId=${teamId}`);
      setPlayers(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, [teamId]);

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("role", form.role);
    data.append("teamId", teamId);
    if (image) data.append("image", image);

    try {
      if (editingId) {
        await axios.put(`/api/player/${editingId}`, data);
      } else {
        await axios.post(`/api/player/create`, data);
      }

      setForm({ name: "", role: "" });
      setImage(null);
      setPreview("");
      setEditingId(null);

      fetchPlayers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (row) => {
    setEditingId(row._id);
    setForm({ name: row.name, role: row.role });
    setPreview(row.image);
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/player/${id}`);
    fetchPlayers();
  };

  const columns = [
    {
      field: "image",
      headerName: "Player",
      width: 220,
      renderCell: (params) => (
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar src={params.row.image} />
          <Typography>{params.row.name}</Typography>
        </Box>
      ),
    },
    { field: "role", headerName: "Role", width: 150 },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <>
          <IconButton onClick={() => handleEdit(params.row)}>
            <EditIcon />
          </IconButton>
          <IconButton
            color="error"
            onClick={() => handleDelete(params.row._id)}
          >
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <Box p={4}>
      <Button onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        ← Back to Teams
      </Button>

      <Typography variant="h4" mb={3}>
        🎮 Team Players
      </Typography>

      {/* FORM */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit} display="grid" gap={2}>
            <TextField
              label="Player Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <TextField
              select
              label="Role"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              {roles.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>

            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                setImage(file);
                if (file) setPreview(URL.createObjectURL(file));
              }}
            />

            {preview && (
              <Avatar src={preview} sx={{ width: 80, height: 80 }} />
            )}

            <Button variant="contained" type="submit">
              {editingId ? "Update Player" : "Add Player"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* TABLE */}
      <div style={{ height: 400 }}>
        <DataGrid
          rows={players}
          columns={columns}
          getRowId={(row) => row._id}
          pageSize={5}
        />
      </div>
    </Box>
  );
};

export default Players;