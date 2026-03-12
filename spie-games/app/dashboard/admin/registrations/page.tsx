"use client";

import { useEffect, useState } from "react";

interface Registration {
  id: string;
  createdAt: string;
  Player: {
    name: string;
    nickname: string;
  };
  Event: {
    title: string;
    game: {
      name: string;
    };
  };
}

interface Game {
  id: string;
  name: string;
}

interface Event {
  id: string;
  title: string;
  game: {
    name: string;
  };
}

export default function AdminRegistrationsPage() {

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [game, setGame] = useState("");
  const [event, setEvent] = useState("");
  const [date, setDate] = useState("");

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [sort, setSort] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  // debounce buscador
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const loadFilters = async () => {

    const [gamesRes, eventsRes] = await Promise.all([
      fetch("/api/games"),
      fetch("/api/events")
    ]);

    const gamesData = await gamesRes.json();
    const eventsData = await eventsRes.json();

    setGames(gamesData);
    setEvents(eventsData);
  };

  const loadRegistrations = async () => {

    const params = new URLSearchParams({
      search: debouncedSearch,
      game,
      event,
      date,
      page: page.toString(),
      sort,
      order
    });

    const res = await fetch(`/api/admin/registrations?${params}`);
    const data = await res.json();

    setRegistrations(data.registrations);
    setPages(data.pages);
    setTotal(data.total);
  };

  useEffect(() => {
    loadFilters();
  }, []);

  useEffect(() => {
    loadRegistrations();
  }, [page, debouncedSearch, game, event, date, sort, order]);

  const removeRegistration = async (id: string) => {

    if (!confirm("Eliminar inscripción?")) return;

    await fetch(`/api/admin/registrations/${id}`, {
      method: "DELETE"
    });

    loadRegistrations();
  };

  const filteredEvents = game
    ? events.filter(e => e.game.name === game)
    : events;

  const toggleSort = (column: string) => {

    if (sort === column) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSort(column);
      setOrder("asc");
    }
  };

  return (
    <div className="flex flex-col gap-6">

      <h1 className="text-3xl font-bold text-red-500">
        Inscripciones
      </h1>

      <p className="text-gray-400">
        Total registros: {total}
      </p>

      {/* filtros */}

      <div className="flex flex-wrap gap-3">

        <input
          placeholder="Buscar jugador o nickname"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 bg-gray-900 rounded border border-gray-700"
        />

        <select
          value={game}
          onChange={(e) => {
            setGame(e.target.value);
            setEvent("");
            setPage(1);
          }}
          className="p-2 bg-gray-900 rounded border border-gray-700"
        >
          <option value="">Todos los juegos</option>
          {games.map(g => (
            <option key={g.id} value={g.name}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          value={event}
          onChange={(e) => {
            setEvent(e.target.value);
            setPage(1);
          }}
          className="p-2 bg-gray-900 rounded border border-gray-700"
        >
          <option value="">Todos los eventos</option>
          {filteredEvents.map(ev => (
            <option key={ev.id} value={ev.title}>
              {ev.title}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setPage(1);
          }}
          className="p-2 bg-gray-900 rounded border border-gray-700"
        />

      </div>

      {/* tabla */}

      <div className="bg-gray-900 rounded overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-gray-800">
            <tr>

              <th
                className="p-3 cursor-pointer"
                onClick={() => toggleSort("Player.name")}
              >
                Jugador
              </th>

              <th className="p-3">
                Nick
              </th>

              <th className="p-3">
                Evento
              </th>

              <th className="p-3">
                Juego
              </th>

              <th
                className="p-3 cursor-pointer"
                onClick={() => toggleSort("createdAt")}
              >
                Fecha
              </th>

              <th className="p-3">
                Acciones
              </th>

            </tr>
          </thead>

          <tbody>

            {registrations.map(reg => (
              <tr key={reg.id} className="border-t border-gray-800">

                <td className="p-3">{reg.Player.name}</td>
                <td className="p-3">{reg.Player.nickname}</td>
                <td className="p-3">{reg.Event.title}</td>
                <td className="p-3">{reg.Event.game.name}</td>

                <td className="p-3">
                  {new Date(reg.createdAt).toLocaleDateString()}
                </td>

                <td className="p-3">
                  <button
                    onClick={() => removeRegistration(reg.id)}
                    className="bg-red-600 px-3 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* paginación */}

      <div className="flex gap-2 flex-wrap">

        {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`px-3 py-1 rounded ${
              page === p
                ? "bg-red-600"
                : "bg-gray-800"
            }`}
          >
            {p}
          </button>
        ))}

      </div>

    </div>
  );
}