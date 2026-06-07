import { Star } from "lucide-react";
import { achievements } from "@/data/achievements";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

type AchievementsSectionProps = {
  compact?: boolean;
};

export function AchievementsSection({ compact = false }: AchievementsSectionProps) {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!compact ? (
          <SectionHeader
            eyebrow="Pencapaian"
            title="Catatan Pencapaian"
            description="Bagian ini disiapkan untuk menampilkan pencapaian kerja atau apresiasi yang relevan."
          />
        ) : null}

        {achievements.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((achievement) => (
              <Card key={`${achievement.title}-${achievement.year}`}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
                  <Star aria-hidden size={22} />
                </div>
                <h3 className="text-base font-bold text-neutral-950">
                  {achievement.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-neutral-700">
                  {achievement.year}
                </p>
                <p className="mt-3 text-sm leading-7 text-neutral-600">
                  {achievement.description}
                </p>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
              <Star aria-hidden size={22} />
            </div>
            <p className="text-sm font-medium text-neutral-700">
              Pencapaian akan ditambahkan.
            </p>
          </Card>
        )}
      </div>
    </section>
  );
}
