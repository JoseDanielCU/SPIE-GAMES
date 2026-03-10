"use client";

import React, { useState, useEffect } from "react";

// Interfaces según DB Prisma
interface Event {
  id: string;
  name: string;
  date: string;
}

interface Tournament {
  id: string;
  name: string;
  date: string;
}

type GameType = "VIDEOGAME" | "BOARDGAME";

interface Game {
  id: string;
  name: string;
  type: GameType;
  description?: string;
  platform?: string;
  maxPlayers?: number;
  tournaments?: Tournament[];
  events?: Event[];
}

// Componente reutilizable para cada juego
function GameCard({ game }: { game: Game }) {
  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-bold text-white">{game.name}</h3>
      {game.platform && (
        <p className="text-sm text-gray-300">Plataforma: {game.platform}</p>
      )}
      {game.description && (
        <p className="text-sm text-gray-300">{game.description}</p>
      )}

      <p className="text-sm mt-2">
        Torneos:{" "}
        {game.tournaments?.length
          ? game.tournaments.map((t) => t.name).join(", ")
          : "Sin torneos"}
      </p>

      <p className="text-sm">
        Eventos:{" "}
        {game.events?.length
          ? game.events.map((e) => e.name).join(", ")
          : "Sin eventos"}
      </p>
    </div>
  );
}

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await fetch("/api/games");
        const data = await res.json();
        setGames(data.games);
      } catch (error) {
        console.error("Error fetching games:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  const boardGames = games.filter((g) => g.type === "BOARDGAME");
  const videoGames = games.filter((g) => g.type === "VIDEOGAME");

  if (loading) {
    return <p className="text-white">Cargando juegos...</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold text-red-500 drop-shadow-[0_0_5px_red]">
        Juegos
      </h1>

      {/* Videojuegos */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Videojuegos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Juegos de mesa */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Juegos de mesa</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boardGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}