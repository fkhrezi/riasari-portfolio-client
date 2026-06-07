import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

type CertificationsSectionProps = {
  compact?: boolean;
};

export function CertificationsSection({ compact = false }: CertificationsSectionProps) {
  return (
    <section className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!compact ? (
          <SectionHeader
            eyebrow="Sertifikasi & Pelatihan"
            title="Pengembangan Kompetensi"
            description="Bagian ini disiapkan untuk menampilkan sertifikasi, pelatihan, atau kursus yang relevan."
          />
        ) : null}

        {certifications.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((certification) => (
              <Card key={`${certification.title}-${certification.year}`}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
                  <Award aria-hidden size={22} />
                </div>
                <h3 className="text-base font-bold text-neutral-950">
                  {certification.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-neutral-700">
                  {certification.issuer} - {certification.year}
                </p>
                <p className="mt-3 text-sm leading-7 text-neutral-600">
                  {certification.description}
                </p>
                {certification.credentialUrl ? (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-professional-accent"
                  >
                    Lihat Kredensial
                    <ExternalLink aria-hidden size={15} />
                  </a>
                ) : null}
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
              <Award aria-hidden size={22} />
            </div>
            <p className="text-sm font-medium text-neutral-700">
              Sertifikasi dan pelatihan akan ditambahkan.
            </p>
          </Card>
        )}
      </div>
    </section>
  );
}
