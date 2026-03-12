import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const games = await prisma.game.findMany({
    include: {
      Event: true,
      Tournament: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(games);
}