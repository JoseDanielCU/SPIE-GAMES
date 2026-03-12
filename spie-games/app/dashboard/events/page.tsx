"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Player {
  id: string;
  nickname: string;
}

interface Registration {
  id: string;
  Player: Player;
}

interface Game {
  name: string;
}

interface Event {
  id: string;
  title: string;
  description?: string;
  date: string;
  maxParticipants?: number;
  game: Game;
  Registration: Registration[];
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);

  const loadEvents = async () => {
    const res = await fetch("/api/events");
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div className="flex flex-col gap-10 p-8 bg-black min-h-screen">
      <h1 className="text-4xl font-bold text-red-500 drop-shadow-[0_0_10px_red]">
        Eventos
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => {
          const participants = event.Registration.length;
          const max = event.maxParticipants ?? "∞";
          const full = event.maxParticipants && participants >= event.maxParticipants;

          return (
            <div
              key={event.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-red-500 hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition"
            >
              <h2 className="text-2xl font-bold text-white mb-2">{event.title}</h2>

              <p className="text-gray-400 text-sm mb-1">Juego: {event.game.name}</p>
              <p className="text-gray-400 text-sm mb-2">
                Fecha: {new Date(event.date).toLocaleDateString()}
              </p>

              {event.description && (
                <p className="text-gray-300 text-sm mb-3">{event.description}</p>
              )}

              <p className="text-gray-400 text-sm mb-2">
                Participantes: {participants} / {max}
              </p>

              {full && (
                <p className="text-red-400 text-sm font-semibold mb-2">
                  Evento lleno
                </p>
              )}

              {/* Lista de jugadores */}
              <div className="text-sm text-gray-300 mb-3 space-y-1 max-h-32 overflow-y-auto">
                {event.Registration.length > 0 ? (
                  event.Registration.map((reg) => (
                    <div key={reg.id} className="px-2 py-1 bg-gray-800 rounded">
                      {reg.Player.nickname}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No hay jugadores registrados aún</p>
                )}
              </div>

              {/* Botón de registro */}
              <Link
                href={`/dashboard/events/${event.id}/register`}
                className={`block text-center mt-3 px-4 py-2 rounded font-semibold transition ${
                  full
                    ? "bg-gray-600 pointer-events-none"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {full ? "Evento lleno" : "Registrarse"}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}