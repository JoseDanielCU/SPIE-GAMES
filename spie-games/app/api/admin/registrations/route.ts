import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET(req: NextRequest) {

  const { searchParams } = new URL(req.url);

  const search = searchParams.get("search") || "";
  const game = searchParams.get("game") || "";
  const event = searchParams.get("event") || "";
  const date = searchParams.get("date") || "";

  const page = Number(searchParams.get("page") || 1);
  const limit = 10;

  const where: any = {
    AND: []
  };

  if (search) {
    where.AND.push({
      OR: [
        {
          Player: {
            nickname: { contains: search, mode: "insensitive" }
          }
        },
        {
          Player: {
            name: { contains: search, mode: "insensitive" }
          }
        }
      ]
    });
  }

  if (game) {
    where.AND.push({
      Event: {
        game: {
          name: game
        }
      }
    });
  }

  if (event) {
    where.AND.push({
      Event: {
        title: event
      }
    });
  }

  if (date) {
    where.AND.push({
      createdAt: {
        gte: new Date(date)
      }
    });
  }

  const registrations = await prisma.registration.findMany({
    where,
    include: {
      Player: true,
      Event: {
        include: {
          game: true
        }
      }
    },
    orderBy: {
      createdAt: "desc"
    },
    skip: (page - 1) * limit,
    take: limit
  });

  const total = await prisma.registration.count({ where });

  return NextResponse.json({
    registrations,
    total,
    pages: Math.ceil(total / limit)
  });
}