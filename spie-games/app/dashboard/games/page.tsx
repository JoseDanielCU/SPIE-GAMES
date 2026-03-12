"use client";

import { useEffect, useState } from "react";

interface Event {
  id: string;
  title: string;
  date: string;
}

interface Tournament {
  id: string;
  name: string;
}

interface Game {
  id: string;
  name: string;
  description?: string;
  platform?: string;
  maxPlayers?: number;
  Event: Event[];
  Tournament: Tournament[];
}

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>([]);

  const loadGames = async () => {
    const res = await fetch("/api/games");
    const data = await res.json();
    setGames(data);
  };

  useEffect(() => {
    loadGames();
  }, []);

  return (
    <div className="flex flex-col gap-10 p-8 bg-black min-h-screen">
      <h1 className="text-4xl font-bold text-red-500 drop-shadow-[0_0_10px_red]">
        Juegos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-red-500 hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition"
          >
            <h2 className="text-2xl font-bold text-white mb-2">{game.name}</h2>

            {game.description && (
              <p className="text-gray-400 text-sm mb-2">{game.description}</p>
            )}

            <div className="flex flex-wrap gap-3 text-gray-400 text-sm mb-3">
              {game.platform && <span>Plataforma: {game.platform}</span>}
              {game.maxPlayers && <span>Max jugadores: {game.maxPlayers}</span>}
              <span>Torneos: {game.Tournament.length}</span>
              <span>Eventos: {game.Event.length}</span>
            </div>

            {/* Torneos */}
            <div className="mt-3">
              <h3 className="text-red-400 text-sm font-semibold mb-1">Torneos</h3>
              {game.Tournament.length > 0 ? (
                <ul className="space-y-1">
                  {game.Tournament.map((t) => (
                    <li
                      key={t.id}
                      className="text-gray-300 text-sm bg-gray-800 px-2 py-1 rounded hover:bg-gray-700 transition"
                    >
                      {t.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm">Sin torneos</p>
              )}
            </div>

            {/* Eventos */}
            <div className="mt-3">
              <h3 className="text-red-400 text-sm font-semibold mb-1">Eventos</h3>
              {game.Event.length > 0 ? (
                <ul className="space-y-1">
                  {game.Event.map((e) => (
                    <li
                      key={e.id}
                      className="text-gray-300 text-sm bg-gray-800 px-2 py-1 rounded hover:bg-gray-700 transition"
                    >
                      {e.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm">Sin eventos</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}