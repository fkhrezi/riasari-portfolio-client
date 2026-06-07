import { skillGroups } from "@/data/skills";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

type SkillsSectionProps = {
  compact?: boolean;
};

export function SkillsSection({ compact = false }: SkillsSectionProps) {
  return (
    <section id="keterampilan" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!compact ? (
          <SectionHeader
            eyebrow="Keterampilan"
            title="Kemampuan Kerja"
            description="Keterampilan disusun dalam kategori profesional tanpa persentase agar mudah dibaca dan realistis."
          />
        ) : null}
        <div className="grid gap-4 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <Card key={group.title}>
              <h3 className="text-base font-bold text-neutral-950">{group.title}</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex min-h-11 items-center justify-between gap-3 rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2"
                  >
                    <span className="text-sm font-medium text-neutral-800">
                      {skill.name}
                    </span>
                    <span className="shrink-0 rounded-md border border-neutral-200 bg-white px-2 py-1 text-xs font-semibold text-neutral-600">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
