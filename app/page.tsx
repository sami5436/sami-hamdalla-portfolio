import { experience, projects } from "./data";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-20 sm:py-28">
      <section className="space-y-5">
        <h1 className="font-serif text-5xl sm:text-6xl leading-none">
          Sami Hamdalla
        </h1>
        <p className="text-[color:var(--color-muted)]">
          software engineer · houston, tx
        </p>
        <div className="space-y-3 pt-4 text-[15px] leading-relaxed">
          <p>
            CS senior at the University of Houston. Right now I&rsquo;m at{" "}
            <span className="underline decoration-neutral-300 underline-offset-4">
              NASA
            </span>{" "}
            building tools for flight controllers.
          </p>
          <p>
            Off the clock: family guy, pickleball enthusiast (getting better,
            slowly), and forever chasing the next thing worth building.
          </p>
        </div>
      </section>

      <Section title="experience">
        <ul className="space-y-5">
          {experience.map((job) => (
            <li
              key={job.company + job.dates}
              className="grid grid-cols-[140px_1fr] gap-4 text-[15px]"
            >
              <span className="pt-0.5 text-sm text-[color:var(--color-muted)] tabular-nums">
                {job.dates}
              </span>
              <div>
                <p className="flex items-center gap-2 font-medium">
                  {job.company}
                  {job.current && (
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"
                      aria-label="currently here"
                    />
                  )}
                </p>
                <p className="text-sm text-[color:var(--color-muted)]">
                  {job.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="projects">
        <ul className="space-y-5">
          {projects.map((p) => {
            const inner = (
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-[color:var(--color-muted)]">
                  {p.blurb}
                </p>
                <p className="mt-1 text-xs text-[color:var(--color-muted)]">
                  {p.tech.join(" · ")}
                </p>
              </div>
            );
            return (
              <li key={p.name} className="text-[15px]">
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block transition-opacity hover:opacity-60"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="elsewhere">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <Link href="mailto:smhamdalla@gmail.com">email</Link>
          <Link href="https://github.com/sami5436">github</Link>
          <Link href="https://linkedin.com/in/sami-hamdalla">linkedin</Link>
        </ul>
      </Section>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--color-muted)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Link({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noreferrer"
        className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
      >
        {children}
      </a>
    </li>
  );
}
