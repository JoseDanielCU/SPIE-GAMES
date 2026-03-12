import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { name, description, platform, maxPlayers } = await req.json();

  const game = await prisma.game.update({
    where: { id: params.id },
    data: {
      name,
      description,
      platform,
      maxPlayers: maxPlayers ? Number(maxPlayers) : null,
    },
  });

  return NextResponse.json(game);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await prisma.game.delete({
    where: { id: params.id },
  });

  return NextResponse.json({ success: true });
}