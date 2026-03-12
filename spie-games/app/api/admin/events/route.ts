import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { randomUUID } from "crypto";

export async function GET() {
  const events = await prisma.event.findMany({
    include: {
      game: true
    },
    orderBy: {
      date: "asc"
    }
  });

  return NextResponse.json(events);
}

export async function POST(req: NextRequest) {
  const { title, description, date, maxParticipants, gameId } = await req.json();

  const event = await prisma.event.create({
    data: {
      id: randomUUID(),
      title,
      description,
      date: new Date(date),
      maxParticipants: maxParticipants ? Number(maxParticipants) : null,
      gameId
    }
  });

  return NextResponse.json(event);
}