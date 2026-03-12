import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { randomUUID } from "crypto";

export async function GET() {
  const games = await prisma.game.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(games);
}

export async function POST(req: NextRequest) {
  const { name, description, platform, maxPlayers } = await req.json();

  const game = await prisma.game.create({
    data: {
      id: randomUUID(),
      name,
      description,
      platform,
      maxPlayers: maxPlayers ? Number(maxPlayers) : null,
    },
  });

  return NextResponse.json(game);
}