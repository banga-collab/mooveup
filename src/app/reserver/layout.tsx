import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Réserver en ligne", template: "%s · Gymora" },
  description: "Réservez votre rendez-vous en ligne au groupe Gymora : Gymora Beauty, Gymora Spa, Gymora Men, Gymora Centre et Gymora Kids.",
  robots: { index: true },
};

/** Pages publiques (sans connexion), pensées pour le téléphone */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-canvas">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between px-4">
          <Link href="/reserver" aria-label="Gymora, réserver">
            <Image src="/logo.png" alt="Gymora" width={473} height={136} priority className="h-auto w-28" />
          </Link>
          <span className="text-xs text-muted">Réservation en ligne</span>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-4 pb-16 pt-6">{children}</main>
    </div>
  );
}
