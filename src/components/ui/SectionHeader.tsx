type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-9 max-w-3xl text-center">
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-professional-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-bold text-neutral-950 md:text-3xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-neutral-600">{description}</p>
      ) : null}
    </div>
  );
}
