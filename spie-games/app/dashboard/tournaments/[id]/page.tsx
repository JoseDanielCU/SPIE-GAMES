"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Trophy, Gamepad2, Calendar } from "lucide-react";

interface Game {
  id: string;
  name: string;
}

interface Event {
  id: string;
  title: string;
  date: string;
}

interface Player {
  id: string;
  nickname: string;
  name: string;
}

interface Registration {
  id: string;
  Player: Player;
}

interface Tournament {
  id: string;
  name: string;
  type: string;
  createdAt: string;
  game: Game | null;
  Event: Event[];
  Registration: Registration[];
}

export default function TournamentDetailsPage() {
  const params = useParams();
  const { id } = params;

  const [tournament, setTournament] = useState<Tournament | null>(null);

  const loadTournament = async () => {
    const res = await fetch(`/api/tournaments/${id}`);
    const data = await res.json();
    setTournament(data);
  };

  useEffect(() => {
    loadTournament();
  }, [id]);

  if (!tournament) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Cargando torneo...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 p-8 bg-black min-h-screen text-white">
      <h1 className="text-4xl font-bold text-red-500 drop-shadow-[0_0_10px_red]">
        {tournament.name}
      </h1>

      <div className="bg-gray-900 rounded-xl p-6 flex flex-col gap-4 border border-gray-800">
        <p className="text-gray-400 text-sm">
          Tipo: {tournament.type.replace("_", " ")}
        </p>

        {tournament.game && (
          <p className="text-gray-400 text-sm">
            Juego: {tournament.game.name}
          </p>
        )}

        <p className="text-gray-400 text-sm">
          Fecha de creación: {new Date(tournament.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Eventos asociados */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h2 className="text-2xl font-bold text-red-400 mb-3 flex items-center gap-2">
          <Calendar /> Eventos asociados
        </h2>

        {tournament.Event.length > 0 ? (
          <ul className="space-y-2">
            {tournament.Event.map((e) => (
              <li key={e.id} className="bg-gray-800 p-3 rounded flex justify-between">
                <span>{e.title}</span>
                <span className="text-gray-400 text-sm">
                  {new Date(e.date).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No hay eventos asociados a este torneo.</p>
        )}
      </div>

      {/* Jugadores registrados */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h2 className="text-2xl font-bold text-red-400 mb-3 flex items-center gap-2">
          <Gamepad2 /> Jugadores inscritos
        </h2>

        {tournament.Registration.length > 0 ? (
          <ul className="space-y-2">
            {tournament.Registration.map((r) => (
              <li key={r.id} className="bg-gray-800 p-3 rounded flex justify-between">
                <span>{r.Player.nickname}</span>
                <span className="text-gray-400 text-sm">{r.Player.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No hay jugadores registrados aún.</p>
        )}
      </div>
    </div>
  );
}