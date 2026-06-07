import { Download, FileText, Mail, MapPin, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";

export function HeroSection() {
  return (
    <section id="beranda" className="bg-neutral-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1.45fr_0.75fr] md:py-12 lg:px-8">
        <div className="fade-in">
          <p className="mb-4 inline-flex rounded-md border border-neutral-200 bg-white px-3 py-1 text-sm font-semibold text-professional-accent">
            Administrasi, Customer Service, Front Office, dan Operational Support
          </p>
          <h1 className="text-4xl font-bold leading-tight text-neutral-950 sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-3xl text-xl font-semibold leading-8 text-neutral-800">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-600">
            {profile.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-600">
            {profile.introduction}
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-neutral-700">
            <MapPin aria-hidden size={17} className="text-professional-accent" />
            {profile.location}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              icon={<MessageCircle aria-hidden size={18} />}
            >
              Hubungi via WhatsApp
            </ButtonLink>
            <ButtonLink
              href={`mailto:${profile.email}`}
              variant="secondary"
              icon={<Mail aria-hidden size={18} />}
            >
              Kirim Email
            </ButtonLink>
            <ButtonLink
              href={profile.cvPath}
              variant="outline"
              download
              icon={<Download aria-hidden size={18} />}
            >
              Download CV
            </ButtonLink>
            <ButtonLink
              href="/resume"
              variant="outline"
              icon={<FileText aria-hidden size={18} />}
            >
              Lihat Resume
            </ButtonLink>
          </div>
        </div>

        <div className="fade-in fade-in-delay">
          <ProfilePhoto src={profile.photoPath} alt={`Foto profil ${profile.name}`} />
        </div>
      </div>
    </section>
  );
}
