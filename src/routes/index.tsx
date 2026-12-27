import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Calculator,
  Database,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Monitor,
  Table2,
  Target,
  X,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { profile } from "@/lib/profile";

const title = `${profile.name} — ${profile.degree} Portfolio`;
const description = `Portfolio of ${profile.name}, a ${profile.degree} student: skills in Excel, SQL, accounting and computer applications, certifications and projects.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const skills = [
  {
    icon: Table2,
    name: "Microsoft Excel",
    level: "Basic",
    text: "Entering and organising data, simple formulas and tidy, readable worksheets.",
  },
  {
    icon: Database,
    name: "SQL",
    level: "Beginner",
    text: "Writing simple queries to read, filter and sort information in a database.",
  },
  {
    icon: Calculator,
    name: "Accounting",
    level: "Coursework",
    text: "Core accounting principles studied as part of the B.Com curriculum.",
  },
  {
    icon: Monitor,
    name: "Computer Applications",
    level: "Coursework",
    text: "Using computer tools and software to support everyday business tasks.",
  },
];

const certifications = [
  {
    name: "HP LIFE",
    issuer: "HP Foundation",
    text: "Online learning programme in business and IT skills.",
  },
  {
    name: "IECD",
    issuer: "Bharathidasan University",
    text: "Institute for Entrepreneurship and Career Development, Bharathidasan University.",
  },
];

function Pending({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-full border border-dashed border-gold px-3 py-1 text-xs tracking-wide text-gold-deep">
      {children}
    </span>
  );
}

function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-gold-deep">
        <span>{index}</span>
        <span className="h-px w-10 bg-gold" />
        <span>{label}</span>
      </p>
      <h2 className="mt-5 font-display text-4xl leading-tight text-foreground md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

const section = "mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28";
const card =
  "h-full rounded-lg border border-border bg-card p-7 transition duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-soft";

function Index() {
  const [open, setOpen] = useState(false);
  const initial = profile.name.trim().split(/\s+/).pop()?.charAt(0) ?? "";

  return (
    <div className="min-h-screen bg-background font-sans font-light text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 md:px-10">
          <a href="#home" className="font-display text-xl tracking-wide text-foreground">
            {profile.name}
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-gold-deep"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex size-10 items-center justify-center text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav
            aria-label="Mobile"
            className="animate-rise border-t border-border bg-background px-6 py-4 md:hidden"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-3 text-base tracking-wide text-foreground last:border-0"
              >
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Home */}
        <section
          id="home"
          className="relative flex min-h-svh items-center overflow-hidden px-6 pt-16 md:px-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-24 size-[28rem] rounded-full bg-gold-soft opacity-70 blur-3xl"
          />
          <div className="relative mx-auto w-full max-w-5xl py-16">
            <p className="animate-rise flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-gold-deep">
              <span className="h-px w-10 bg-gold" />
              Portfolio
            </p>
            <h1
              className="animate-rise mt-6 font-display text-5xl leading-[1.02] break-words text-foreground sm:text-7xl md:text-8xl"
              style={{ animationDelay: "120ms" }}
            >
              {profile.name}
            </h1>
            <p
              className="animate-rise mt-5 font-display text-2xl italic text-gold-deep md:text-3xl"
              style={{ animationDelay: "240ms" }}
            >
              {profile.degree} student
            </p>
            <p
              className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: "360ms" }}
            >
              A commerce student building a foundation in accounting, spreadsheets and data, and
              learning how business and technology work together.
            </p>
            <div
              className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "480ms" }}
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm tracking-wide text-primary-foreground transition hover:opacity-90"
              >
                View projects <ArrowDown className="size-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold px-7 py-3.5 text-sm tracking-wide text-foreground transition hover:bg-gold-soft"
              >
                Get in touch
              </a>
            </div>
          </div>
          <span
            aria-hidden
            className="absolute bottom-10 right-6 hidden font-display text-[11rem] leading-none text-gold-soft md:right-10 md:block"
          >
            {initial}
          </span>
        </section>

        {/* About */}
        <section id="about" className="border-t border-border bg-card">
          <div className={section}>
            <SectionHeading index="01" label="About me" title="Education and career goals" />
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal>
                <article className={`${card} bg-background`}>
                  <GraduationCap className="size-6 text-gold-deep" strokeWidth={1.25} />
                  <h3 className="mt-5 font-display text-2xl">Education</h3>
                  <p className="mt-3 text-lg text-foreground">{profile.degree}</p>
                  <p className="mt-2 text-muted-foreground">
                    {profile.college ?? <Pending>College name to be added</Pending>}
                  </p>
                  {profile.year && <p className="mt-1 text-muted-foreground">{profile.year}</p>}
                  <p className="mt-5 leading-relaxed text-muted-foreground">
                    A degree that combines commerce subjects such as accounting and finance with
                    practical computer applications.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={120}>
                <article className={`${card} bg-background`}>
                  <Target className="size-6 text-gold-deep" strokeWidth={1.25} />
                  <h3 className="mt-5 font-display text-2xl">Career goals</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    To begin a career in accounting, finance or business operations, where I can
                    apply what I am learning and keep growing my skills in Excel, SQL and computer
                    applications.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-border">
          <div className={section}>
            <SectionHeading index="02" label="Skills" title="What I am learning and using" />
            <div className="grid gap-6 sm:grid-cols-2">
              {skills.map((s, i) => (
                <Reveal key={s.name} delay={i * 90}>
                  <article className={card}>
                    <div className="flex items-start justify-between gap-4">
                      <s.icon className="size-6 text-gold-deep" strokeWidth={1.25} />
                      <span className="rounded-full bg-gold-soft px-3 py-1 text-xs uppercase tracking-[0.16em] text-gold-deep">
                        {s.level}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl">{s.name}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="border-t border-border bg-card">
          <div className={section}>
            <SectionHeading index="03" label="Certifications" title="Courses completed" />
            <div className="grid gap-6 md:grid-cols-2">
              {certifications.map((c, i) => (
                <Reveal key={c.name} delay={i * 120}>
                  <article className={`${card} bg-background`}>
                    <Award className="size-6 text-gold-deep" strokeWidth={1.25} />
                    <h3 className="mt-5 font-display text-3xl">{c.name}</h3>
                    <p className="mt-1 text-sm uppercase tracking-[0.18em] text-gold-deep">
                      {c.issuer}
                    </p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{c.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-border">
          <div className={section}>
            <SectionHeading index="04" label="Projects" title="Business and finance work" />
            {profile.projects.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {profile.projects.map((p, i) => (
                  <Reveal key={p.title} delay={i * 90}>
                    <article className={card}>
                      <p className="font-display text-lg text-gold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{p.summary}</p>
                      {p.tools && (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {p.tools.map((t) => (
                            <li
                              key={t}
                              className="rounded-full bg-gold-soft px-3 py-1 text-xs tracking-wide text-gold-deep"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal>
                <div className="rounded-lg border border-dashed border-gold bg-card px-7 py-14 text-center">
                  <BookOpen className="mx-auto size-7 text-gold-deep" strokeWidth={1.25} />
                  <p className="mt-5 font-display text-2xl">Projects to be added</p>
                  <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted-foreground">
                    Practical business and finance projects will appear here once their details
                    are provided.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border bg-card">
          <div className={`${section} text-center`}>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">05 — Contact</p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
                Let&rsquo;s connect
              </h2>
              <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted-foreground">
                Open to internships, entry-level opportunities and conversations about commerce
                and technology.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm tracking-wide text-primary-foreground transition hover:opacity-90 sm:w-auto"
                  >
                    <Mail className="size-4" /> {profile.email}
                  </a>
                ) : (
                  <span className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-gold px-7 py-3.5 text-sm tracking-wide text-gold-deep sm:w-auto">
                    <Mail className="size-4" /> Email to be added
                  </span>
                )}
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold px-7 py-3.5 text-sm tracking-wide text-foreground transition hover:bg-gold-soft sm:w-auto"
                  >
                    <Linkedin className="size-4" /> LinkedIn <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <span className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-gold px-7 py-3.5 text-sm tracking-wide text-gold-deep sm:w-auto">
                    <Linkedin className="size-4" /> LinkedIn to be added
                  </span>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        <span className="mx-auto mb-4 block h-px w-12 bg-gold-gradient" />
        {profile.name} · {profile.degree}
      </footer>
    </div>
  );
}
