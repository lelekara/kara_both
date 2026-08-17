import { QrCode, Share2, Images } from "lucide-react";

const steps = [
  {
    icon: QrCode,
    title: "Créez votre événement",
    description:
      "Mariage, anniversaire ou soirée d'entreprise : votre album est prêt en quelques secondes.",
  },
  {
    icon: Share2,
    title: "Partagez le QR code",
    description:
      "Affichez le code ou envoyez le lien. Vos invités y accèdent sans installer la moindre application.",
  },
  {
    icon: Images,
    title: "Collectez les souvenirs",
    description:
      "Les photos arrivent en direct dans un album commun. Téléchargez tout d'un seul clic.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">
            Comment ça marche
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Trois étapes, aucune friction
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/40"
            >
              <span className="absolute right-6 top-6 font-mono text-sm text-muted-foreground/50">
                0{i + 1}
              </span>
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
