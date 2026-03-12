import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {

  const events = await prisma.event.findMany({
    include: {
      game: true,
      Registration: {
        include: {
          Player: true
        }
      }
    },
    orderBy: {
      date: "asc"
    }
  });

  return NextResponse.json(events);
}