"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EventRegisterPage() {

  const router = useRouter();
  const params = useParams();

  const eventId = params.id as string;

  const [name, setName] = useState("");
  const [nickname, setNickname] = useState("");

  const register = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/registrations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        nickname,
        eventId
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    alert("Registro exitoso");

    router.push("/dashboard/events");
  };

  return (
    <div className="flex justify-center items-center min-h-screen">

      <form
        onSubmit={register}
        className="bg-gray-900 p-8 rounded-lg flex flex-col gap-4 w-96"
      >

        <h1 className="text-2xl font-bold text-red-500">
          Registro al evento
        </h1>

        <input
          placeholder="Nombre"
          value={name}
          onChange={e => setName(e.target.value)}
          className="p-2 rounded bg-gray-800"
          required
        />

        <input
          placeholder="Nickname gamer"
          value={nickname}
          onChange={e => setNickname(e.target.value)}
          className="p-2 rounded bg-gray-800"
          required
        />

        <button
          className="bg-red-500 hover:bg-red-600 p-2 rounded"
        >
          Registrarme
        </button>

      </form>

    </div>
  );
}