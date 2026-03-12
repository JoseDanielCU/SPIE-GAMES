"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gamepad2, Trophy, Calendar } from "lucide-react";

interface Game {
  id: string;
  name: string;
}

interface Tournament {
  id: string;
  title: string;
  date: string;
}

interface Event {
  id: string;
  title: string;
  date: string;
}

export default function DashboardPage() {

  const [games, setGames] = useState<Game[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  const loadData = async () => {

  const [gamesRes, tournamentsRes, eventsRes] = await Promise.all([
    fetch("/api/games"),
    fetch("/api/tournaments"),
    fetch("/api/events")
  ]);

  const gamesJson = await gamesRes.json();
  const tournamentsJson = await tournamentsRes.json();
  const eventsJson = await eventsRes.json();

  const gamesData =
    Array.isArray(gamesJson) ? gamesJson : gamesJson.games || gamesJson.data || [];

  const tournamentsData =
    Array.isArray(tournamentsJson)
      ? tournamentsJson
      : tournamentsJson.tournaments || tournamentsJson.data || [];

  const eventsData =
    Array.isArray(eventsJson)
      ? eventsJson
      : eventsJson.events || eventsJson.data || [];

  setGames(gamesData);
  setTournaments(tournamentsData);
  setEvents(eventsData);
};

  useEffect(() => {
    loadData();
  }, []);

  const upcomingEvents = events.slice(0, 3);
  const recentTournaments = tournaments.slice(0, 3);

  return (
    <div className="min-h-screen bg-linear-to-b from-black via-gray-900 to-black text-white p-8">

      {/* HEADER */}

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-red-500 drop-shadow-[0_0_10px_red]">
          Dashboard SPIE Games
        </h1>

        <p className="text-gray-400 mt-2">
          Explora juegos, torneos y eventos disponibles en la plataforma.
        </p>
      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center gap-4">
          <Gamepad2 className="text-red-500" size={32} />
          <div>
            <p className="text-gray-400 text-sm">Juegos disponibles</p>
            <p className="text-2xl font-bold">{games.length}</p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center gap-4">
          <Trophy className="text-red-500" size={32} />
          <div>
            <p className="text-gray-400 text-sm">Torneos</p>
            <p className="text-2xl font-bold">{tournaments.length}</p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center gap-4">
          <Calendar className="text-red-500" size={32} />
          <div>
            <p className="text-gray-400 text-sm">Eventos</p>
            <p className="text-2xl font-bold">{events.length}</p>
          </div>
        </div>

      </div>

      {/* CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* JUEGOS */}

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-red-500 hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition">

          <div className="flex items-center gap-3 mb-4">
            <Gamepad2 className="text-red-500" />
            <h2 className="text-2xl font-bold text-red-400">
              Juegos
            </h2>
          </div>

          <p className="mb-6 text-gray-400">
            Explora todos los juegos disponibles en la plataforma.
          </p>

          <Link
            href="/dashboard/games"
            className="inline-block bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold"
          >
            Ver juegos
          </Link>

        </div>

        {/* TORNEOS */}

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-red-500 hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition">

          <div className="flex items-center gap-3 mb-4">
            <Trophy className="text-red-500" />
            <h2 className="text-2xl font-bold text-red-400">
              Torneos
            </h2>
          </div>

          <ul className="mb-6 space-y-2">

            {recentTournaments.map(t => (
              <li
                key={t.id}
                className="flex justify-between items-center bg-gray-800 rounded px-3 py-2"
              >
                <span>{t.title}</span>
                <span className="text-gray-400 text-sm">
                  {new Date(t.date).toLocaleDateString()}
                </span>
              </li>
            ))}

          </ul>

          <Link
            href="/dashboard/tournaments"
            className="inline-block bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold"
          >
            Ver torneos
          </Link>

        </div>

        {/* EVENTOS */}

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-red-500 hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition">

          <div className="flex items-center gap-3 mb-4">
            <Calendar className="text-red-500" />
            <h2 className="text-2xl font-bold text-red-400">
              Eventos
            </h2>
          </div>

          <ul className="mb-6 space-y-2">

            {upcomingEvents.map(e => (
              <li
                key={e.id}
                className="flex justify-between items-center bg-gray-800 rounded px-3 py-2"
              >
                <span>{e.title}</span>
                <span className="text-gray-400 text-sm">
                  {new Date(e.date).toLocaleDateString()}
                </span>
              </li>
            ))}

          </ul>

          <Link
            href="/dashboard/events"
            className="inline-block bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold"
          >
            Ver eventos
          </Link>

        </div>

      </div>

    </div>
  );
}