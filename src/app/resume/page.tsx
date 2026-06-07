import {
  Award,
  CalendarDays,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import type { ReactNode } from "react";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { careerFocus, profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

function ResumeBlock({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-8">
      <h2 className="mb-5 border-b border-neutral-200 pb-3 text-xl font-bold text-neutral-950">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  return (
    <main className="bg-white">
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-professional-accent">
                Resume Online
              </p>
              <h1 className="text-4xl font-bold text-neutral-950">{profile.name}</h1>
              <p className="mt-4 max-w-3xl text-lg font-semibold leading-8 text-neutral-800">
                {profile.headline}
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-neutral-700">
                <span className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2">
                  <MapPin aria-hidden size={16} className="text-professional-accent" />
                  {profile.location}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 transition hover:text-professional-accent"
                >
                  <Mail aria-hidden size={16} className="text-professional-accent" />
                  {profile.email}
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 transition hover:text-professional-accent"
                >
                  <Phone aria-hidden size={16} className="text-professional-accent" />
                  {profile.phone}
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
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
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ResumeBlock title="Ringkasan Profil">
          <Card>
            <p className="text-base leading-8 text-neutral-700">{profile.summary}</p>
            <p className="mt-4 text-base leading-8 text-neutral-700">
              {profile.introduction}
            </p>
          </Card>
        </ResumeBlock>

        <ResumeBlock title="Fokus Karier">
          <div className="flex flex-wrap gap-3">
            {careerFocus.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </ResumeBlock>

        <ResumeBlock title="Keterampilan">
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
        </ResumeBlock>

        <ResumeBlock id="pengalaman" title="Pengalaman Kerja Lengkap">
          <div className="grid gap-5">
            {experiences.map((item) => (
              <Card key={`${item.company}-${item.period}`} className="p-5 md:p-6">
                <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="text-lg font-bold text-neutral-950">
                      {item.company}
                    </h3>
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
        </ResumeBlock>

        <ResumeBlock id="pendidikan" title="Pendidikan Lengkap">
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <Card key={`${item.institution}-${item.period}`}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-neutral-100 text-professional-accent">
                  <GraduationCap aria-hidden size={22} />
                </div>
                <h3 className="text-base font-bold text-neutral-950">
                  {item.institution}
                </h3>
                <p className="mt-2 text-sm font-semibold text-neutral-700">
                  {item.degree}
                </p>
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
        </ResumeBlock>

        <ResumeBlock title="Sertifikasi & Pelatihan">
          {certifications.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {certifications.map((item) => (
                <Card key={`${item.title}-${item.year}`}>
                  <Award aria-hidden className="mb-4 text-professional-accent" size={24} />
                  <h3 className="text-base font-bold text-neutral-950">{item.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-neutral-700">
                    {item.issuer} - {item.year}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <p className="text-sm font-medium text-neutral-700">
                Sertifikasi dan pelatihan akan ditambahkan.
              </p>
            </Card>
          )}
        </ResumeBlock>

        <ResumeBlock title="Pencapaian">
          {achievements.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {achievements.map((item) => (
                <Card key={`${item.title}-${item.year}`}>
                  <Star aria-hidden className="mb-4 text-professional-accent" size={24} />
                  <h3 className="text-base font-bold text-neutral-950">{item.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-neutral-700">
                    {item.year}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <p className="text-sm font-medium text-neutral-700">
                Pencapaian akan ditambahkan.
              </p>
            </Card>
          )}
        </ResumeBlock>

        <div className="flex justify-center py-8">
          <ButtonLink
            href={profile.cvPath}
            variant="secondary"
            download
            icon={<Download aria-hidden size={18} />}
          >
            Download CV
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
