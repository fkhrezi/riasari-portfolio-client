import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/education";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

type EducationSectionProps = {
  limit?: number;
  compact?: boolean;
};

export function EducationSection({ limit, compact = false }: EducationSectionProps) {
  const displayedEducation = limit ? education.slice(0, limit) : education;

  return (
    <section id="pendidikan" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!compact ? (
          <SectionHeader
            eyebrow="Pendidikan"
            title="Latar Belakang Pendidikan"
            description="Pendidikan utama yang mendukung pemahaman administrasi, manajemen keuangan, dan perbankan."
          />
        ) : null}
        <div className="grid gap-4 md:grid-cols-2">
          {displayedEducation.map((item) => (
            <Card key={`${item.institution}-${item.period}`} className="p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
                <GraduationCap aria-hidden size={22} />
              </div>
              <h3 className="text-base font-bold text-neutral-950">{item.institution}</h3>
              <p className="mt-2 text-sm font-semibold text-neutral-700">{item.degree}</p>
              <div className="mt-4 grid gap-2 text-sm text-neutral-600">
                <span>{item.period}</span>
                <span className="inline-flex items-center gap-2">
                  <MapPin aria-hidden size={16} />
                  {item.location}
                </span>
                {item.status ? <span>Status: {item.status}</span> : null}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
