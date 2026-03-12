"use client";

import { useEffect, useState } from "react";

interface Game {
  id: string;
  name: string;
}

interface Event {
  id: string;
  title: string;
  description?: string;
  date: string;
  maxParticipants?: number;
  game: Game;
  gameId: string;
}

export default function AdminEventsPage() {

  const [events, setEvents] = useState<Event[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    maxParticipants: "",
    gameId: ""
  });

  const loadEvents = async () => {
    const res = await fetch("/api/admin/events");
    const data = await res.json();
    setEvents(data);
  };

  const loadGames = async () => {
    const res = await fetch("/api/games");
    const data = await res.json();
    setGames(data);
  };

  useEffect(() => {
    loadEvents();
    loadGames();
  }, []);

  const handleSubmit = async () => {

    const method = editingId ? "PUT" : "POST";

    const url = editingId
      ? `/api/admin/events/${editingId}`
      : "/api/admin/events";

    await fetch(url, {
      method,
      body: JSON.stringify(form),
      headers: {
        "Content-Type": "application/json"
      }
    });

    setForm({
      title: "",
      description: "",
      date: "",
      maxParticipants: "",
      gameId: ""
    });

    setEditingId(null);
    loadEvents();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/events/${id}`, {
      method: "DELETE"
    });

    loadEvents();
  };

  const handleEdit = (event: Event) => {
    setEditingId(event.id);

    setForm({
      title: event.title,
      description: event.description || "",
      date: event.date.slice(0, 10),
      maxParticipants: event.maxParticipants?.toString() || "",
      gameId: event.gameId
    });
  };

  return (
    <div className="flex flex-col gap-10">

      <h1 className="text-3xl font-bold text-red-500">
        Admin - Eventos
      </h1>

      {/* FORM */}

      <div className="bg-gray-900 p-6 rounded-lg flex flex-col gap-3 max-w-lg">

        <input
          placeholder="Título"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        />

        <textarea
          placeholder="Descripción"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        />

        <input
          placeholder="Máx participantes"
          value={form.maxParticipants}
          onChange={(e) =>
            setForm({ ...form, maxParticipants: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        />

        <select
          value={form.gameId}
          onChange={(e) =>
            setForm({ ...form, gameId: e.target.value })
          }
          className="p-2 rounded bg-gray-800"
        >
          <option value="">Seleccionar juego</option>

          {games.map(game => (
            <option key={game.id} value={game.id}>
              {game.name}
            </option>
          ))}

        </select>

        <button
          onClick={handleSubmit}
          className="bg-red-500 p-2 rounded hover:bg-red-600"
        >
          {editingId ? "Actualizar Evento" : "Crear Evento"}
        </button>

      </div>

      {/* LISTA */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {events.map(event => (

          <div
            key={event.id}
            className="bg-gray-800 p-4 rounded-lg"
          >

            <h3 className="text-lg font-bold">
              {event.title}
            </h3>

            <p className="text-sm text-gray-400">
              Juego: {event.game?.name}
            </p>

            <p className="text-sm text-gray-400">
              Fecha: {new Date(event.date).toLocaleDateString()}
            </p>

            {event.maxParticipants && (
              <p className="text-sm text-gray-400">
                Máx: {event.maxParticipants}
              </p>
            )}

            <div className="flex gap-2 mt-3">

              <button
                onClick={() => handleEdit(event)}
                className="bg-yellow-500 px-3 py-1 rounded"
              >
                Editar
              </button>

              <button
                onClick={() => handleDelete(event.id)}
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