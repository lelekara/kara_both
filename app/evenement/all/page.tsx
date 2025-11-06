// app/evenement/all/page.tsx
import React from 'react'
import prisma from "@/lib/prisma";
import { QRCodeSVG } from 'qrcode.react';
import DeleteEventButton from "@/components/DeleteEventButton";
import UpgradeButton from '@/components/upgradeButton'; // <-- 1. Importer le bouton
import { auth } from '@/lib/auth'; // <-- 2. Importer l'auth
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function seeAllPAge() {
  // 3. Récupérer la session pour sécuriser la page
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return redirect("/sign-in");
  }

  // 4. Récupérer UNIQUEMENT les événements de cet utilisateur
  const evenements = await prisma.evenement.findMany({
    where: {
      userId: session.user.id, // <-- SÉCURITÉ IMPORTANTE
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      titre: true,
      date: true,
      description: true,
      plan: true, // <-- On a besoin de ce champ
    }
  });

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Tous mes événements</h1>
      <ul className="space-y-4">
        {evenements.length === 0 && <li>Aucun événement trouvé.</li>}
        {evenements.map((event) => (
          <li key={event.id} className="p-4 border rounded-lg bg-white shadow hover:bg-orange-50 transition-colors flex items-center justify-between gap-4">
            <div>
              <div className="text-lg font-semibold">{event.titre || "Événement sans titre"}</div>
              {/* ... (infos de l'événement) ... */}
            </div>
            <div className="flex items-center gap-4">
              <QRCodeSVG
                value={`${process.env.NEXT_PUBLIC_BASE_URL}/evenement/${event.titre}`}
                size={100}
                className="rounded-lg shrink-0"
              />
              
              {/* --- 5. LOGIQUE D'AFFICHAGE DU BOUTON --- */}
              {event.plan === 'PRO' ? (
                <span className="px-3 py-1 text-sm font-bold text-green-700 bg-green-100 rounded-full">
                  PRO
                </span>
              ) : (
                <UpgradeButton eventId={event.id} />
              )}
              
              <DeleteEventButton eventId={event.id} />
              {/* --- FIN DE LA LOGIQUE --- */}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}