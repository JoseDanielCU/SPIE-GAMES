"use client";

import { useEffect, useState } from "react";

interface Game {
  id: string;
  name: string;
}

interface Tournament {
  id: string;
  name: string;
  type: string;
  gameId: string;
  game: Game;
}

export default function AdminTournamentsPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    type: "SINGLE_ELIMINATION",
    gameId: "",
  });

  const loadTournaments = async () => {
    const res = await fetch("/api/admin/tournaments");
    const data = await res.json();
    setTournaments(data);
  };

  const loadGames = async () => {
    const res = await fetch("/api/games");
    const data = await res.json();
    setGames(data);
  };

  useEffect(() => {
    loadTournaments();
    loadGames();
  }, []);

  const handleSubmit = async () => {
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/tournaments/${editingId}`
      : "/api/admin/tournaments";

    await fetch(url, {
      method,
      body: JSON.stringify(form),
      headers: { "Content-Type": "application/json" },
    });

    setForm({
      name: "",
      type: "SINGLE_ELIMINATION",
      gameId: "",
    });

    setEditingId(null);
    loadTournaments();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/tournaments/${id}`, {
      method: "DELETE",
    });

    loadTournaments();
  };

  const handleEdit = (t: Tournament) => {
    setEditingId(t.id);

    setForm({
      name: t.name,
      type: t.type,
      gameId: t.gameId,
    });
  };

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-3xl font-bold text-red-500">
        Admin - Torneos
      </h1>

      {/* FORM */}
      <div className="bg-gray-900 p-6 rounded-lg flex flex-col gap-3 max-w-lg">

        <input
          placeholder="Nombre del torneo"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        />

        <select
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        >
          <option value="SINGLE_ELIMINATION">
            Single Elimination
          </option>
          <option value="DOUBLE_ELIMINATION">
            Double Elimination
          </option>
          <option value="ROUND_ROBIN">
            Round Robin
          </option>
        </select>

        <select
          value={form.gameId}
          onChange={(e) =>
            setForm({ ...form, gameId: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        >
          <option value="">Seleccionar juego</option>

          {games.map((game) => (
            <option key={game.id} value={game.id}>
              {game.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleSubmit}
          className="bg-red-500 p-2 rounded hover:bg-red-600"
        >
          {editingId ? "Actualizar Torneo" : "Crear Torneo"}
        </button>
      </div>

      {/* LISTA */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tournaments.map((t) => (
          <div
            key={t.id}
            className="bg-gray-800 p-4 rounded-lg flex flex-col gap-2"
          >
            <h3 className="text-lg font-bold">{t.name}</h3>

            <p className="text-sm text-gray-400">
              Juego: {t.game?.name}
            </p>

            <p className="text-sm text-gray-400">
              Tipo: {t.type}
            </p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(t)}
                className="bg-yellow-500 px-3 py-1 rounded"
              >
                Editar
              </button>

              <button
                onClick={() => handleDelete(t.id)}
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