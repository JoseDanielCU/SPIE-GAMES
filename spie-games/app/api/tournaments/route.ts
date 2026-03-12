import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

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