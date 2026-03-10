import React from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">


      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Juegos */}
        <div className="bg-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-[0_0_25px_red] transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3 text-red-400">Juegos</h2>
          <p className="mb-4 text-gray-200">
            Visualiza todos los juegos disponibles y próximos lanzamientos.
          </p>
          <Link
            href="/dashboard/games"
            className="text-red-500 font-semibold hover:underline"
          >
            Ver juegos
          </Link>
        </div>

        {/* Torneos */}
         <div className="bg-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-[0_0_25px_red] transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3 text-red-400">Torneos</h2>
          <p className="mb-4 text-gray-200">
            Consulta torneos programados y resultados recientes.
          </p>
          <ul className="mb-4 space-y-2">
            <li className="flex justify-between items-center bg-gray-600 rounded px-3 py-1 hover:bg-gray-500 transition">
              <span>Torneo de Ajedrez</span>
              <span className="text-gray-300 text-sm">20 Mar 2026</span>
            </li>
            <li className="flex justify-between items-center bg-gray-600 rounded px-3 py-1 hover:bg-gray-500 transition">
              <span>League of Legends</span>
              <span className="text-gray-300 text-sm">28 Mar 2026</span>
            </li>
          </ul>
          <Link
            href="/dashboard/tournaments"
            className="text-red-500 font-semibold hover:underline"
          >
            Ver todos los torneos
          </Link>
        </div>

        {/* Eventos */}
        <div className="bg-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-[0_0_25px_red] transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3 text-red-400">Eventos</h2>
          <p className="mb-4 text-gray-200">
            Mira eventos próximos y sesiones de juego de tu interés.
          </p>
          <Link
            href="/dashboard/events"
            className="text-red-500 font-semibold hover:underline"
          >
            Ver eventos
          </Link>
        </div>
      </div>
    </div>
  );
}