"use client";
import { useState } from 'react';

// Le bouton doit recevoir l'ID de l'événement
export default function UpgradeButton({ eventId }: { eventId: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    
    // L'ID du produit/tarif de votre dashboard Stripe
    const priceId = "price_1SOjxTPa0V5KvSUES0ThkgN4"; // <-- Votre Price ID
    
    const response = await fetch('/api/stripe/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        priceId: priceId,
        eventId: eventId // <-- Vous devez l'envoyer ici
      }),
    });

    const session = await response.json();

    if (session.url) {
      window.location.href = session.url;
    } else {
      console.error('Erreur:', session.error);
      alert("Une erreur est survenue.");
      setIsLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={isLoading || !eventId}>
      {isLoading ? "Chargement..." : "Passer au Forfait Pro"}
    </button>
  );
}