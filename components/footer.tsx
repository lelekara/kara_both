import { Aperture } from "lucide-react";
import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Aperture className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold tracking-tight">
              Kara<span className="text-primary">Booth</span>
            </span>
          </Link>
          <nav className="flex gap-8">
            <Link
              href="mailto:lelekara.dev@gmail.com"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
            <Link
              href="https://github.com/lelekara"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </Link>
            <Link
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Confidentialité
            </Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} KaraBooth. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
