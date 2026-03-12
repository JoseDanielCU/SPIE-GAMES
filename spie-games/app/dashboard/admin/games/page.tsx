"use client";

import { useEffect, useState } from "react";

interface Game {
  id: string;
  name: string;
  description?: string;
  platform?: string;
  maxPlayers?: number;
}

export default function AdminGamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    platform: "",
    maxPlayers: "",
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  const loadGames = async () => {
    const res = await fetch("/api/admin/games");
    const data = await res.json();
    setGames(data);
  };

  useEffect(() => {
    loadGames();
  }, []);

  const handleSubmit = async () => {
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/games/${editingId}`
      : "/api/admin/games";

    await fetch(url, {
      method,
      body: JSON.stringify(form),
      headers: { "Content-Type": "application/json" },
    });

    setForm({ name: "", description: "", platform: "", maxPlayers: "" });
    setEditingId(null);
    loadGames();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/games/${id}`, {
      method: "DELETE",
    });

    loadGames();
  };

  const handleEdit = (game: Game) => {
    setEditingId(game.id);
    setForm({
      name: game.name || "",
      description: game.description || "",
      platform: game.platform || "",
      maxPlayers: game.maxPlayers?.toString() || "",
    });
  };

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-3xl font-bold text-red-500">Admin - Juegos</h1>

      {/* FORM */}
      <div className="bg-gray-900 p-6 rounded-lg flex flex-col gap-3 max-w-lg">
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-2 rounded bg-gray-800"
        />

        <input
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="p-2 rounded bg-gray-800"
        />

        <input
          placeholder="Plataforma"
          value={form.platform}
          onChange={(e) => setForm({ ...form, platform: e.target.value })}
          className="p-2 rounded bg-gray-800"
        />

        <input
          placeholder="Max players"
          value={form.maxPlayers}
          onChange={(e) => setForm({ ...form, maxPlayers: e.target.value })}
          className="p-2 rounded bg-gray-800"
        />

        <button
          onClick={handleSubmit}
          className="bg-red-500 p-2 rounded hover:bg-red-600"
        >
          {editingId ? "Actualizar Juego" : "Crear Juego"}
        </button>
      </div>

      {/* LISTA */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-gray-800 p-4 rounded-lg flex flex-col gap-2"
          >
            <h3 className="font-bold text-lg">{game.name}</h3>

            {game.description && (
              <p className="text-sm text-gray-400">{game.description}</p>
            )}

            {game.platform && (
              <p className="text-sm text-gray-400">
                Plataforma: {game.platform}
              </p>
            )}

            {game.maxPlayers && (
              <p className="text-sm text-gray-400">
                Jugadores: {game.maxPlayers}
              </p>
            )}

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => handleEdit(game)}
                className="bg-yellow-500 px-3 py-1 rounded"
              >
                Editar
              </button>

              <button
                onClick={() => handleDelete(game.id)}
                className="bg-red-600 px-3 py-1 rounded"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}