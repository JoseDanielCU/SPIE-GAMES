"use client";

import Link from "next/link";
import Image from "next/image";

export default function Home() {
  // Generar 100 estrellas aleatorias
  const stars = Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100, // porcentaje vertical
    left: Math.random() * 100, // porcentaje horizontal
    size: Math.random() * 2 + 1, // tamaño de 1 a 3px
    delay: Math.random() * 5, // para animación de parpadeo
  }));

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-black font-sans text-white overflow-hidden">

      {/* Estrellas */}
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Contenido principal */}
      <main className="relative z-10 flex flex-col items-center gap-12 p-16">
        <Image
          src="/Logo_Spie.png"
          alt="SPIE-Games Logo"
          width={320}
          height={50}
          priority
          className="drop-shadow-[0_0_10px_red]"
        />

        <div className="text-center">
          <h1 className="text-5xl font-extrabold mb-4 text-red-500 drop-shadow-[0_0_15px_red]">
            Bienvenido a SPIE-Games
          </h1>
          <p className="text-lg text-gray-300 max-w-lg mx-auto">
            La plataforma oficial para administrar juegos, torneos y eventos del capítulo SPIE.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 px-10 py-4 bg-red-600 text-white font-bold rounded-full shadow-[0_0_20px_red] hover:shadow-[0_0_30px_red] hover:bg-red-700 transition-all duration-300"
        >
          Ir al Dashboard
        </Link>
      </main>
    </div>
  );
}