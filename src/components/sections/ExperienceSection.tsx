import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

type ExperienceSectionProps = {
  limit?: number;
  compact?: boolean;
};

function getDisplayedExperiences(limit?: number) {
  if (!limit) {
    return experiences;
  }

  if (limit >= 5 && experiences.length >= 6) {
    return [...experiences.slice(0, 4), experiences[5]];
  }

  return experiences.slice(0, limit);
}

export function ExperienceSection({ limit, compact = false }: ExperienceSectionProps) {
  const displayedExperiences = getDisplayedExperiences(limit);
  const isLimited = Boolean(limit && limit < experiences.length);

  return (
    <section id="pengalaman" className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!compact ? (
          <SectionHeader
            eyebrow="Pengalaman Kerja"
            title="Riwayat Profesional"
            description="Pengalaman ditulis ulang secara formal dengan fokus pada pelayanan, komunikasi pelanggan, administrasi, dan dukungan operasional."
          />
        ) : null}

        <div className="mx-auto grid max-w-5xl gap-5">
          {displayedExperiences.map((item) => (
            <Card key={`${item.company}-${item.period}`} className="p-5 md:p-6">
              <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="text-lg font-bold text-neutral-950">{item.company}</h3>
                  <p className="mt-1 text-sm font-semibold text-professional-accent">
                    {item.position}
                  </p>
                </div>
                <div className="grid gap-2 text-sm text-neutral-600 md:text-right">
                  <span className="inline-flex items-center gap-2 md:justify-end">
                    <CalendarDays aria-hidden size={16} />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-2 md:justify-end">
                    <MapPin aria-hidden size={16} />
                    {item.location}
                  </span>
                </div>
              </div>
              <ul className="mt-5 grid gap-2 text-sm leading-7 text-neutral-700">
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-professional-accent" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {isLimited ? (
          <div className="mt-8 text-center">
            <ButtonLink href="/resume" variant="outline">
              Lihat Riwayat Lengkap
            </ButtonLink>
          </div>
        ) : (
          <div className="mt-6 text-center text-sm text-neutral-600">
            <Link href="/#kontak" className="font-semibold text-professional-accent">
              Hubungi Riasari
            </Link>{" "}
            untuk informasi lebih lanjut terkait pengalaman kerja.
          </div>
        )}
      </div>
    </section>
  );
}
