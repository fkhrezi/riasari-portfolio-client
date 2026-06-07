import { careerFocus } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CareerFocusSection() {
  return (
    <section id="fokus-karier" className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fokus Karier"
          title="Arah Profesional"
          description="Bidang pekerjaan yang menjadi fokus utama untuk pengembangan karier berikutnya."
        />
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
          {careerFocus.map((focus) => (
            <Badge key={focus}>{focus}</Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
