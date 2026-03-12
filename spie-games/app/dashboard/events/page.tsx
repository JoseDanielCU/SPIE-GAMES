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

  const register = async (eventId: string) => {

      const playerId = localStorage.getItem("playerId");

      if (!playerId) {
        alert("No tienes un player creado");
        return;
      }

      await fetch("/api/registrations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        playerId,
        eventId
      })
    });

    loadEvents();
  };

  return (
    <div className="flex flex-col gap-10">

      <h1 className="text-3xl font-bold text-red-500">
        Eventos
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {events.map(event => {

          const participants = event.Registration.length;
          const max = event.maxParticipants ?? "∞";
          const full =
              event.maxParticipants &&
              participants >= event.maxParticipants;
          return (
            <div
              key={event.id}
              className="bg-gray-900 p-5 rounded-lg flex flex-col gap-3"
            >

              <h2 className="text-xl font-bold">
                {event.title}
              </h2>

              <p className="text-sm text-gray-400">
                Juego: {event.game.name}
              </p>

              <p className="text-sm text-gray-400">
                Fecha: {new Date(event.date).toLocaleDateString()}
              </p>

              {event.description && (
                <p className="text-sm">
                  {event.description}
                </p>
              )}

              <p className="text-sm text-gray-400">
                Participantes: {participants} / {max}
              </p>
                {full && (
                  <p className="text-red-400 text-sm font-semibold">
                    Evento lleno
                  </p>
                )}
              {/* lista de jugadores */}

              <div className="text-sm text-gray-300">
                {event.Registration.map(reg => (
                  <div key={reg.id}>
                    {reg.Player.nickname}
                  </div>
                ))}
              </div>

              <Link
              href={`/dashboard/events/${event.id}/register`}
              className={`mt-3 p-2 rounded text-center ${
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