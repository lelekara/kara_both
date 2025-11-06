// app/api/cron/delete-old-events/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { supabaseAdmin } from '@/lib/supabaseAdmin'; // (Nécessite lib/supabaseAdmin.ts)

export async function GET(request: Request) {
  // 1. Sécuriser l'API Route
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  // 2. Calculer la date "limite" (il y a 14 jours)
  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

  // 3. Trouver tous les événements "FREE" à supprimer
  const eventsToDelete = await prisma.evenement.findMany({
    where: {
      plan: 'FREE',
      createdAt: {
        lt: fourteenDaysAgo, // "lt" = Less Than (plus ancien que)
      },
    },
    select: { id: true }, // On n'a besoin que des IDs
  });

  if (eventsToDelete.length === 0) {
    return NextResponse.json({ success: true, message: 'Aucun événement à supprimer' });
  }

  const eventIds = eventsToDelete.map(e => e.id);

  // 4. SUPPRIMER LES DOSSIERS DE SUPABASE STORAGE (TRÈS IMPORTANT)
  for (const eventId of eventIds) {
    const { data: files, error: listError } = await supabaseAdmin
      .storage
      .from('uploads')
      .list(eventId);
    
    if (files && files.length > 0) {
      const filePaths = files.map(file => `${eventId}/${file.name}`);
      await supabaseAdmin.storage.from('uploads').remove(filePaths);
    }
  }

  // 5. Supprimer les événements de la BDD (Prisma)
  // Le ON DELETE CASCADE s'occupera de supprimer les 'Photo'
  const deleteResult = await prisma.evenement.deleteMany({
    where: {
      id: {
        in: eventIds,
      },
    },
  });

  return NextResponse.json({ 
    success: true, 
    message: `${deleteResult.count} événements anciens supprimés.` 
  });
}