import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { randomUUID } from "crypto";

export async function GET() {
  const tournaments = await prisma.tournament.findMany({
    include: {
      game: true,
      Event: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(tournaments);
}

export async function POST(req: NextRequest) {
  const { name, type, gameId, eventId } = await req.json();

  const tournament = await prisma.tournament.create({
    data: {
      id: randomUUID(),
      name,
      type,
      gameId,
      eventId: eventId || null,
    },
  });

  return NextResponse.json(tournament);
}