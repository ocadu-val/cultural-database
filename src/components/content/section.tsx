export function Section({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      {children}
    </section>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-4">
      <h2 className="font-heading text-lg leading-none font-semibold tracking-tight">{children}</h2>
      <span aria-hidden className="h-px flex-1 bg-linear-to-r from-border to-transparent" />
    </div>
  );
}

export function SectionBody({ children }: { children: React.ReactNode }) {
  return <dl className="grid gap-x-8 gap-y-5 rounded-xl bg-card p-5 ring-1 ring-foreground/10 sm:grid-cols-2">{children}</dl>;
}
