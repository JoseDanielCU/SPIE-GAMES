// src/app/api/games/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (!globalForPrisma.prisma) globalForPrisma.prisma = prisma;

export async function GET() {
  try {
    const games = await prisma.game.findMany();
    return NextResponse.json(games);
  } catch (err) {
    console.error('Prisma GET /games error:', err);
    return NextResponse.json({ error: 'Failed to fetch games' }, { status: 500 });
  }
}