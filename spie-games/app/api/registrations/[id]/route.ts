import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(req: NextRequest) {

  const { name, nickname, eventId } = await req.json();

  if (!name || !nickname || !eventId) {
    return NextResponse.json(
      { error: "Missing fields" },
      { status: 400 }
    );
  }

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: {
      Registration: true
    }
  });

  if (!event) {
    return NextResponse.json(
      { error: "Event not found" },
      { status: 404 }
    );
  }

  if (
    event.maxParticipants &&
    event.Registration.length >= event.maxParticipants
  ) {
    return NextResponse.json(
      { error: "Event is full" },
      { status: 400 }
    );
  }

  // crear player
  const player = await prisma.player.create({
    data: {
      name,
      nickname
    }
  });

  // crear registro
  const registration = await prisma.registration.create({
    data: {
      playerId: player.id,
      eventId
    },
    include: {
      Player: true
    }
  });

  return NextResponse.json(registration);
}