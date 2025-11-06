// app/api/stripe/webhook/route.ts
import { NextResponse } from 'next/server';
import { Stripe } from 'stripe';
import prisma from '@/lib/prisma';
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  const body = await request.text();
  
  // Correction pour 'headers() should be awaited'
  const headersList = await headers();
  const signature = headersList.get('stripe-signature') as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  // Gérer l'événement de paiement unique
  switch (event.type) {
    case 'checkout.session.completed': {
      // Récupérez les IDs que nous avons stockés dans les métadonnées
      const userId = session.metadata?.userId;
      const eventId = session.metadata?.eventId; // <-- On récupère l'ID de l'événement

      if (!userId || !eventId) {
        console.error('Erreur Webhook: userId ou eventId manquant dans les métadonnées');
        // Répondre 200 à Stripe pour qu'il n'essaie plus, mais logguer l'erreur
        return NextResponse.json({ received: true, error: "Metadata manquante" });
      }

      try {
        // C'EST L'ACTION CLÉ : Mettre à jour l'événement pour le passer en "PRO"
        await prisma.evenement.update({
          where: {
            id: eventId,
          },
          data: {
            plan: 'PRO', // Met à jour le statut de l'événement
          },
        });

        console.log(`[SUCCESS] Événement ${eventId} passé en PRO pour l'utilisateur ${userId}`);

      } catch (dbError) {
        console.error(`[DB_ERROR] Échec de la mise à jour de l'événement ${eventId}:`, dbError);
        // Si la BDD plante, on renvoie une erreur 500 pour que Stripe réessaie
        return NextResponse.json({ error: 'Erreur base de données' }, { status: 500 });
      }
      
      break;
    }
    default:
      console.warn(`Unhandled event type: ${event.type}`);
  }

  // Répondre 200 OK à Stripe
  return NextResponse.json({ received: true });
}