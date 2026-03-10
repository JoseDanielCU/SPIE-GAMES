import { prisma } from "@/app/lib/prisma"; // Asegúrate de exportar prisma en lib/prisma.ts
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const games = await prisma.game.findMany({
      include: {
        Event: {
          select: {
            id: true,
            date: true,
          },
        },
        Tournament: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ games });
  } catch (error) {
    console.error("Error fetching games:", error);
    return NextResponse.json(
      { error: "No se pudieron obtener los juegos" },
      { status: 500 }
    );
  }
}