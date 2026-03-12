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
    <div className="flex flex-col gap-10">
      <h1 className="text-3xl font-bold text-red-500 drop-shadow-[0_0_5px_red]">
        Juegos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-gray-800 p-5 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-bold text-white">{game.name}</h2>

            {game.description && (
              <p className="text-gray-400 text-sm mt-1">
                {game.description}
              </p>
            )}

            {game.platform && (
              <p className="text-gray-400 text-sm mt-1">
                Plataforma: {game.platform}
              </p>
            )}

            {game.maxPlayers && (
              <p className="text-gray-400 text-sm mt-1">
                Max jugadores: {game.maxPlayers}
              </p>
            )}

            {/* Torneos */}
            <div className="mt-3">
              <h3 className="text-red-400 text-sm font-semibold">
                Torneos
              </h3>

              {game.Tournament.length > 0 ? (
                game.Tournament.map((t) => (
                  <p key={t.id} className="text-gray-300 text-sm">
                    • {t.name}
                  </p>
                ))
              ) : (
                <p className="text-gray-500 text-sm">Sin torneos</p>
              )}
            </div>

            {/* Eventos */}
            <div className="mt-3">
              <h3 className="text-red-400 text-sm font-semibold">
                Eventos
              </h3>

              {game.Event.length > 0 ? (
                game.Event.map((e) => (
                  <p key={e.id} className="text-gray-300 text-sm">
                    • {e.title}
                  </p>
                ))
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