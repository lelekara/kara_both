// lib/feature-gate.ts
import prisma from "@/lib/prisma";

// Définissez vos limites ici
const FREE_PLAN_LIMIT = 50; // 50 photos max pour le forfait gratuit

/**
 * Vérifie si un événement peut uploader un certain nombre de photos.
 * @param eventId L'ID de l'événement
 * @param incomingPhotoCount Le nombre de photos qui tentent d'être uploadées
 */
export async function ensureUploadAllowed(eventId: string, incomingPhotoCount: number) {
  const evenement = await prisma.evenement.findUnique({
    where: { id: eventId },
    select: {
      plan: true,
      _count: {
        select: { photos: true }, // Compte les photos existantes
      },
    },
  });

  if (!evenement) {
    throw new Error("Événement non trouvé");
  }

  // Si l'événement est "PRO", on autorise tout
  if (evenement.plan === 'PRO') {
    return {
      allowed: incomingPhotoCount,
      remaining: Infinity, // Ou un nombre très élevé
    };
  }

  // Sinon, on est en "FREE"
  const currentCount = evenement._count.photos;
  const remaining = FREE_PLAN_LIMIT - currentCount;

  if (remaining <= 0) {
    return { allowed: 0, remaining: 0 }; // Quota déjà atteint
  }

  // Calcule combien de photos on peut accepter
  const allowed = Math.min(incomingPhotoCount, remaining);

  return {
    allowed,
    remaining: remaining - allowed,
  };
}