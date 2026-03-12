"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Gamepad2, Trophy } from "lucide-react";

interface Game {
  id: string;
  name: string;
}

interface Tournament {
  id: string;
  name: string;
  type: string;
  createdAt: string;
  game: Game | null;
}

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);

  const loadTournaments = async () => {
    const res = await fetch("/api/tournaments");
    const data = await res.json();
    setTournaments(Array.isArray(data) ? data : data.tournaments || []);
  };

  useEffect(() => {
    loadTournaments();
  }, []);

  return (
    <div className="flex flex-col gap-10 p-8 bg-black min-h-screen">
      <h1 className="text-4xl font-bold text-red-500 drop-shadow-[0_0_10px_red]">
        Torneos
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tournaments.map((t) => (
          <div
            key={t.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-red-500 hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition"
          >
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="text-red-500" />
              <h2 className="text-2xl font-bold text-white">{t.name}</h2>
            </div>

            <p className="text-gray-400 text-sm mb-1">
              Tipo: {t.type.replace("_", " ")}
            </p>

            {t.game && (
              <p className="text-gray-400 text-sm mb-1">
                Juego: {t.game.name}
              </p>
            )}

            <p className="text-gray-400 text-sm mb-3">
              Fecha creación: {new Date(t.createdAt).toLocaleDateString()}
            </p>

            <Link
              href={`/dashboard/tournaments/${t.id}`}
              className="inline-block bg-red-500 hover:bg-red-600 text-center px-4 py-2 rounded font-semibold transition"
            >
              Ver detalles
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}