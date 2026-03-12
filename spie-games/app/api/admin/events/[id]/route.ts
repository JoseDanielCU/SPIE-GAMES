import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { title, description, date, maxParticipants, gameId } = await req.json();

  const event = await prisma.event.update({
    where: { id: params.id },
    data: {
      title,
      description,
      date: new Date(date),
      maxParticipants: maxParticipants ? Number(maxParticipants) : null,
      gameId
    }
  });

  return NextResponse.json(event);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await prisma.event.delete({
    where: { id: params.id }
  });

  return NextResponse.json({ success: true });
}