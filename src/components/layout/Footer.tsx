import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <p className="text-base font-bold">{profile.name}</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-300">
            Profil profesional untuk bidang administrasi, customer service, front office,
            dan operasional.
          </p>
        </div>
        <div className="grid gap-2 text-sm text-neutral-300">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden size={16} />
            {profile.location}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            <Mail aria-hidden size={16} />
            {profile.email}
          </a>
          <a
            href={profile.whatsappUrl}
            className="inline-flex items-center gap-2 transition hover:text-white"
            target="_blank"
            rel="noreferrer"
          >
            <Phone aria-hidden size={16} />
            {profile.phone}
          </a>
        </div>
      </div>
      <div className="border-t border-neutral-800 px-4 py-4 text-center text-xs text-neutral-400">
        Copyright {new Date().getFullYear()} {profile.name}. Semua hak dilindungi.
      </div>
    </footer>
  );
}
