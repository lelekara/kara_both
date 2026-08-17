import Link from "next/link";
import { Check } from "lucide-react";

const freeFeatures = ["Limite de 50 photos", "Stockage pendant 14 jours"];
const proFeatures = [
  "Photos illimitées",
  "Stockage illimité",
  "Téléchargement de toutes les photos (ZIP)",
  'Pas de marque "Powered by"',
];

export default function Pricing() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div className="mb-14 max-w-2xl">
        <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">
          Tarifs
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Testez gratuitement, payez à l&apos;usage
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          Aucun abonnement. Un paiement unique quand votre événement grandit.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Free */}
        <div className="flex flex-col rounded-2xl border border-border bg-card p-8">
          <h3 className="text-lg font-medium text-muted-foreground">Gratuit</h3>
          <p className="mt-4 flex items-baseline gap-1">
            <span className="font-mono text-5xl font-semibold tracking-tight">
              0€
            </span>
          </p>
          <p className="mt-4 min-h-12 text-muted-foreground">
            Parfait pour les petits événements et pour tester le service.
          </p>
          <ul className="mt-8 flex-grow space-y-3">
            {freeFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted">
                  <Check className="h-3 w-3 text-foreground" />
                </span>
                <span className="text-sm">{f}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/create-event"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full border border-border bg-transparent px-6 font-medium transition-colors hover:bg-muted"
          >
            Commencer gratuitement
          </Link>
        </div>

        {/* Pro */}
        <div className="relative flex flex-col overflow-hidden rounded-2xl border-2 border-primary bg-card p-8 shadow-lg">
          <span className="absolute right-6 top-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Populaire
          </span>
          <h3 className="text-lg font-medium text-primary">Événement PRO</h3>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="font-mono text-5xl font-semibold tracking-tight">
              29€
            </span>
            <span className="text-sm text-muted-foreground">/ événement</span>
          </p>
          <p className="mt-4 min-h-12 text-muted-foreground">
            Pour les mariages et grands événements. Paiement unique, sans
            abonnement.
          </p>
          <ul className="mt-8 flex-grow space-y-3">
            {proFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15">
                  <Check className="h-3 w-3 text-primary" />
                </span>
                <span className="text-sm">{f}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/create-event"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Choisir PRO
          </Link>
        </div>
      </div>
    </section>
  );
}
