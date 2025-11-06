// app/api/photos/save/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ensureUploadAllowed } from "@/lib/feature-gate"; // <-- On l'utilise

export async function POST(request: Request) {
  const body = await request.json();
  const { url, evenementId, userId } = body; // url = string, pas un tableau

  if (!url || !evenementId) {
    return NextResponse.json({ error: 'URL et evenementId requis' }, { status: 400 });
  }

  // C'EST LE GARDE-FOU
  // On vérifie si on peut uploader 1 photo
  const { allowed } = await ensureUploadAllowed(evenementId, 1);

  if (allowed === 0) {
    return NextResponse.json(
      { success: false, message: "Quota de photos atteint. Passez en PRO." },
      { status: 403 } // 403 Forbidden
    );
  }

  // Si c'est autorisé, on crée la photo
  const photo = await prisma.photo.create({
    data: { 
      url, 
      evenementId, 
      userId 
    },
  });

  return NextResponse.json({ success: true, data: photo });
}