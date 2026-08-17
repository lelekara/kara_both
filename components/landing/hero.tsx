import Image from "next/image";
import Link from "next/link";
import { ArrowRight, QrCode, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grain pointer-events-none absolute inset-0 opacity-60" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24 lg:py-28">
        <div className="relative z-10 space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Sans application, sans inscription pour vos invités
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Chaque invité tient un morceau de votre{" "}
            <span className="text-primary">plus beau jour</span>.
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            KaraBooth rassemble toutes les photos de votre événement au même
            endroit. Créez un album, partagez un QR code, et regardez les
            souvenirs arriver en direct.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/create-event"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              Créer un événement
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/join-event"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-6 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              Rejoindre un événement
            </Link>
          </div>
          <dl className="flex gap-8 pt-4">
            <div>
              <dt className="font-mono text-2xl font-semibold text-foreground">
                50+
              </dt>
              <dd className="text-sm text-muted-foreground">
                photos offertes
              </dd>
            </div>
            <div className="border-l border-border pl-8">
              <dt className="font-mono text-2xl font-semibold text-foreground">
                0
              </dt>
              <dd className="text-sm text-muted-foreground">
                app à installer
              </dd>
            </div>
            <div className="border-l border-border pl-8">
              <dt className="font-mono text-2xl font-semibold text-foreground">
                1 QR
              </dt>
              <dd className="text-sm text-muted-foreground">à partager</dd>
            </div>
          </dl>
        </div>

        <div className="relative z-10">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl">
            <Image
              src="/SophieEtThomas.png"
              alt="Sophie et Thomas le jour de leur mariage"
              fill
              quality={100}
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6">
              <p className="text-lg font-semibold text-white">
                Mariage de Sophie &amp; Thomas
              </p>
              <p className="text-sm text-white/70">128 photos partagées</p>
            </div>
          </div>

          <div className="absolute -left-4 top-8 z-20 flex items-center gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur md:-left-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <QrCode className="h-6 w-6" />
            </span>
            <div className="pr-2">
              <p className="text-sm font-medium">Scannez pour ajouter</p>
              <p className="font-mono text-xs text-muted-foreground">
                karabooth.app
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
