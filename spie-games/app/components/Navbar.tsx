import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white flex items-center justify-between p-4 shadow-lg">
      {/* Logo con efecto de luz */}
      <h1 className="text-2xl font-extrabold tracking-widest text-red-500 drop-shadow-[0_0_6px_red]">
        SPIE-Games
      </h1>

      {/* Links */}
      <div className="flex gap-6">
        <Link
          href="/"
          className="relative group text-white font-semibold transition-colors"
        >
          Inicio
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/dashboard/games"
          className="relative group text-white font-semibold transition-colors"
        >
          Juegos
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/dashboard/tournaments"
          className="relative group text-white font-semibold transition-colors"
        >
          Torneos
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/dashboard/events"
          className="relative group text-white font-semibold transition-colors"
        >
          Eventos
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/dashboard/admin"
          className="relative group text-white font-semibold transition-colors"
        >
          Admin
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
        </Link>
      </div>
    </nav>
  );
}