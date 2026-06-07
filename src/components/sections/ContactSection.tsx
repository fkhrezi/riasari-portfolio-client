import { Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactSection() {
  return (
    <section id="kontak" className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Kontak"
          title="Hubungi Riasari"
          description="Kontak utama tersedia melalui WhatsApp dan email untuk kebutuhan kesempatan kerja."
        />
        <Card className="mx-auto max-w-4xl p-6 md:p-8">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-xl font-bold text-neutral-950">
                Informasi Kontak
              </h3>
              <div className="mt-5 grid gap-3 text-sm text-neutral-700">
                <span className="inline-flex items-center gap-3">
                  <MapPin aria-hidden size={18} className="text-professional-accent" />
                  {profile.location}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 transition hover:text-professional-accent"
                >
                  <Mail aria-hidden size={18} className="text-professional-accent" />
                  {profile.email}
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 transition hover:text-professional-accent"
                >
                  <Phone aria-hidden size={18} className="text-professional-accent" />
                  WhatsApp: {profile.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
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
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
