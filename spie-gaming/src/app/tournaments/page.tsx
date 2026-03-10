async function getTournaments() {
  const res = await fetch("http://localhost:3000/api/tournaments");
  return res.json();
}

export default async function TournamentsPage() {

  const tournaments = await getTournaments();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Tournaments
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {tournaments.map((t:any) => (
          <div
            key={t.id}
            className="border p-4 rounded-lg"
          >
            <h2 className="text-xl font-bold">{t.name}</h2>
            <p>{t.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}