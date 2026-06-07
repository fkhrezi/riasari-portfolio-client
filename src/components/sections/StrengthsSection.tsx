import { CheckCircle2 } from "lucide-react";
import { professionalStrengths } from "@/data/profile";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function StrengthsSection() {
  return (
    <section className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Keunggulan Profesional"
          title="Nilai Kerja yang Ditawarkan"
          description="Keunggulan yang relevan untuk pekerjaan administrasi, pelayanan, front office, dan operasional."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {professionalStrengths.map((strength) => (
            <Card key={strength.title}>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
                <CheckCircle2 aria-hidden size={22} />
              </div>
              <h3 className="text-base font-bold text-neutral-950">{strength.title}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                {strength.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
