import Link from "next/link";

export default function AdminPage() {
  const panels = [
  {
    title: "Gestionar Juegos",
    description: "Crear, editar o eliminar juegos disponibles en la plataforma.",
    link: "/dashboard/admin/games",
  },
  {
    title: "Gestionar Eventos",
    description: "Administrar eventos del capítulo SPIE.",
    link: "/dashboard/admin/events",
  },
  {
    title: "Gestionar Torneos",
    description: "Crear y organizar torneos para los diferentes juegos.",
    link: "/dashboard/admin/tournaments",
  },
  {
    title: "Gestionar Inscripciones",
    description: "Ver y administrar los jugadores registrados en eventos.",
    link: "/dashboard/admin/registrations",
  },
];

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-3xl font-bold text-red-500 drop-shadow-[0_0_5px_red]">
        Panel de Administración
      </h1>

      <p className="text-gray-300 max-w-2xl">
        Desde aquí puedes administrar los recursos principales de SPIE-Games:
        juegos, eventos, torneos y usuarios registrados en la plataforma.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {panels.map((panel) => (
          <Link
            key={panel.title}
            href={panel.link}
            className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-red-500 hover:shadow-[0_0_15px_rgba(255,0,0,0.4)] transition-all"
          >
            <h2 className="text-xl font-semibold text-white mb-2">
              {panel.title}
            </h2>

            <p className="text-sm text-gray-400">
              {panel.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}