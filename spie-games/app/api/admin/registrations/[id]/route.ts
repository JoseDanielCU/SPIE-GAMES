import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {

  const { id } = await context.params;

  await prisma.registration.delete({
    where: {
      id
    }
  });

  return NextResponse.json({ success: true });
}