// app/api/stripe/create-checkout-session/route.ts

import { NextResponse } from 'next/server';
import { Stripe } from 'stripe';
import prisma from '@/lib/prisma'; // Pour la gestion de l'utilisateur
import { auth } from '@/lib/auth'; // Pour Better Auth
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  
  // 1. On récupère 'eventId' depuis le client
  const { priceId, eventId } = await request.json();

  // 2. Validation
  if (!priceId) {
    return NextResponse.json({ error: 'Le priceId est requis' }, { status: 400 });
  }
  if (!eventId) { // <-- S'assurer qu'on le reçoit bien
    return NextResponse.json({ error: 'Le eventId est requis' }, { status: 400 });
  }

  // 3. Authentification de l'utilisateur
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !session.user) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  // 4. Trouver l'utilisateur dans Prisma
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });
  if (!user) {
    return NextResponse.json({ error: 'Utilisateur non trouvé' }, { status: 404 });
  }

  // 5. Créer un client Stripe (si besoin)
  let stripeCustomerId = user.stripeCustomerId;
  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      metadata: { userId: user.id },
    });
    stripeCustomerId = customer.id;
    await prisma.user.update({
      where: { id: user.id },
      data: { stripeCustomerId: stripeCustomerId },
    });
  }

  // 6. Créer la session Stripe
  try {
    const checkoutSession = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{
        price: priceId,
        quantity: 1,
      }],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/compte?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/compte?canceled=true`,
      
      // 7. C'EST L'ÉTAPE CLÉ : Transmettre les IDs au Webhook
      metadata: {
        userId: user.id,
        eventId: eventId // <-- On le passe à Stripe ici
      }
    });

    return NextResponse.json({ url: checkoutSession.url });

  } catch (error) {
    console.error('Erreur Stripe Checkout:', error);
    return NextResponse.json({ error: (error as Error).message || 'Erreur serveur' }, { status: 500 });
  }
}