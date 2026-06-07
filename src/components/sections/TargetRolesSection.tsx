import { BriefcaseBusiness } from "lucide-react";
import { targetRoles } from "@/data/profile";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TargetRolesSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Posisi yang Dituju"
          title="Terbuka untuk Posisi Berikut"
          description="Daftar posisi yang sesuai dengan pengalaman, minat, dan arah profesional Riasari."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {targetRoles.map((role) => (
            <Card key={role} className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
                <BriefcaseBusiness aria-hidden size={19} />
              </span>
              <span className="text-sm font-semibold text-neutral-800">{role}</span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
