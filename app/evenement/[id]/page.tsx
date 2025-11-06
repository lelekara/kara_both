// app/evenement/[id]/page.tsx
import DropZone from "@/components/dropzone";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";
import UpgradeButton from "@/components/upgradeButton"; // <-- 1. Importer le bouton

interface EventPageParams {
  id: string;
}

export default async function EventPage({
  params,
}: {
  params: Promise<EventPageParams>;
}) {
  const { id } = await params;

  // 2. Récupérer la session (vous le faites déjà)
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // 3. Récupérer l'événement (assurez-vous que 'plan' et 'userId' sont inclus)
  const evenement = await prisma.evenement.findUnique({
    where: {
      id,
    },
    // Si vous n'avez pas de 'select', 'plan' et 'userId' seront inclus par défaut
  });

  if (!evenement) {
    return redirect("/404");
  }

  // 4. Déterminer si l'utilisateur actuel est l'organisateur
  const isOwner = session?.user?.id === evenement.userId;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <Card className="w-full max-w-2xl shadow-2xl rounded-3xl border-0 bg-white/90 backdrop-blur-md">
        <CardHeader>{/* ... (Titre et description) ... */}</CardHeader>
        <CardContent>
          {/* --- 5. BLOC DE MISE À NIVEAU (SEULEMENT POUR L'ORGANISATEUR) --- */}
          {isOwner && evenement.plan === "FREE" && (
            <div className="p-4 mb-6 rounded-lg bg-orange-100 border border-orange-200 text-center shadow-inner">
              <h4 className="font-bold text-orange-700">
                Passez cet événement en PRO !
              </h4>
              <p className="text-sm text-orange-600 mb-4">
                Débloquez les photos illimitées, le stockage permanent et
                supprimez la limite de 50 photos.
              </p>
              <UpgradeButton eventId={evenement.id} />
            </div>
          )}
          {/* --- FIN DU BLOC --- */}

          <div className="flex flex-col items-center justify-center gap-6 py-6">
            <DropZone evenementId={evenement.id} />
            <span className="text-sm text-gray-400">
              Glissez et déposez vos photos ici
            </span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full h-14 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold shadow-lg transition-all duration-200 text-lg">
            <a
              href={`/evenement/${evenement.id}/photos`}
              className="w-full h-full block text-center"
            >
              Voir les photos
            </a>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
