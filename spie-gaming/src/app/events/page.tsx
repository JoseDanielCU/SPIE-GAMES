async function getEvents() {
  const res = await fetch("http://localhost:3000/api/events");
  return res.json();
}

export default async function EventsPage() {

  const events = await getEvents();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Events</h1>

      <div className="grid grid-cols-3 gap-6">
        {events.map((event:any) => (
          <div
            key={event.id}
            className="border p-4 rounded-lg"
          >
            <h2 className="text-xl font-bold">
              {event.title}
            </h2>

            <p>
              {new Date(event.date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}