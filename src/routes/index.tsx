import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Linkedin, Mail, Menu, X } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { profile, type Project } from "@/lib/profile";

const title = `${profile.name} — ${profile.degree} Student | ${profile.brand}`;
const description = `Portfolio of ${profile.name}, a ${profile.degree} student${
  profile.college ? ` at ${profile.college}` : ""
}. Basic Excel, beginner SQL and coursework in accounting and computer applications.`;
const shareImage = `${profile.siteUrl}og.png`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: profile.siteUrl },
      { property: "og:site_name", content: profile.brand },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: `${profile.name}, ${profile.degree} student — ${profile.brand} portfolio`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImage },
    ],
    links: [{ rel: "canonical", href: profile.siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          url: profile.siteUrl,
          description: `${profile.degree} student`,
          ...(profile.college
            ? { affiliation: { "@type": "CollegeOrUniversity", name: profile.college } }
            : {}),
          ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
          ...(profile.linkedin ? { sameAs: [profile.linkedin] } : {}),
          knowsAbout: profile.interests,
        }),
      },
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
  { name: "Microsoft Excel", level: "Basic", text: "Basic level. I am still learning it." },
  { name: "SQL", level: "Beginner", text: "Beginner level. I have only recently started." },
  {
    name: "Accounting",
    level: "Academic coursework",
    text: "Studied as a subject in my B.Com course.",
  },
  {
    name: "Computer Applications",
    level: "Academic coursework",
    text: "Studied as a subject in my B.Com course.",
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

const section = "mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24";
const label = "text-[0.8125rem] uppercase tracking-[0.2em] text-gold-deep";
const primaryButton =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm tracking-wide text-primary-foreground transition-opacity hover:opacity-85 sm:w-auto";
const secondaryButton =
  "inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold px-7 py-3.5 text-sm tracking-wide text-foreground transition-colors hover:bg-gold-soft sm:w-auto";
const pendingButton =
  "inline-flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-gold px-7 py-3.5 text-sm tracking-wide text-gold-deep sm:w-auto";

function Pending({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-full border border-dashed border-gold px-3 py-1 text-[0.8125rem] tracking-wide text-gold-deep">
      {children}
    </span>
  );
}

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className={`flex items-center gap-3 ${label}`}>
        <span>{index}</span>
        <span aria-hidden className="h-px w-10 bg-gold" />
      </p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-border py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
      <dt className={label}>{term}</dt>
      <dd className="leading-relaxed text-foreground">{children}</dd>
    </div>
  );
}

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const details = [
    { term: "Problem", text: project.problem },
    { term: "My contribution", text: project.contribution },
    { term: "Key learning", text: project.learning },
  ].filter((d): d is { term: string; text: string } => Boolean(d.text));

  return (
    <article className="grid gap-6 border-t border-border py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12">
      <div>
        <p className={label}>{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-3 font-display text-3xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>
        {project.tools && project.tools.length > 0 && (
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="text-foreground">Tools:</span> {project.tools.join(", ")}
          </p>
        )}
        {(project.repo || project.demo) && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                GitHub repository <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                Live demo <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>
      <div>
        {project.screenshot && (
          <img
            src={`${import.meta.env.BASE_URL}${project.screenshot.file}`}
            alt={project.screenshot.alt}
            loading="lazy"
            className="mb-6 w-full rounded-sm border border-border"
          />
        )}
        {details.length > 0 && (
          <dl>
            {details.map((d) => (
              <Fact key={d.term} term={d.term}>
                {d.text}
              </Fact>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}

function Index() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 md:px-10">
          <a
            href="#home"
            aria-label={`${profile.brand} — back to top`}
            className="font-display text-xl tracking-[0.12em] text-foreground"
          >
            {profile.brand}
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex size-11 items-center justify-center text-foreground md:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="border-t border-border bg-background px-6 py-2 md:hidden"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-3.5 text-base tracking-wide text-foreground last:border-0"
              >
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        {/* Home */}
        <section id="home" className="flex min-h-svh items-center px-6 pt-16 md:px-10">
          <div className="mx-auto w-full max-w-5xl py-14">
            <p className={`animate-rise flex items-center gap-3 ${label}`}>
              <span aria-hidden className="h-px w-10 bg-gold" />
              {profile.brand} · Portfolio
            </p>
            <h1
              className="animate-rise mt-6 font-display text-6xl leading-[1.02] break-words text-foreground sm:text-7xl md:text-8xl"
              style={{ animationDelay: "80ms" }}
            >
              {profile.name}
            </h1>
            <p
              className="animate-rise mt-4 font-display text-2xl italic text-gold-deep md:text-3xl"
              style={{ animationDelay: "160ms" }}
            >
              {profile.degree} Student
            </p>
            <ul
              aria-label="Areas of study"
              className="animate-rise mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm uppercase tracking-[0.16em] text-foreground"
              style={{ animationDelay: "240ms" }}
            >
              {profile.focus.map((f, i) => (
                <li key={f} className="flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden className="text-gold">
                      |
                    </span>
                  )}
                  {f}
                </li>
              ))}
            </ul>
            <p
              className="animate-rise mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: "320ms" }}
            >
              I study {profile.degree}
              {profile.college ? ` at ${profile.college}` : ""}. My coursework covers accounting
              and computer applications, and I am learning Excel and SQL alongside it.
            </p>
            <div
              className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "400ms" }}
            >
              <a href="#contact" className={primaryButton}>
                Contact me
              </a>
              <a href="#skills" className={secondaryButton}>
                See my skills
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-border bg-card">
          <div className={section}>
            <SectionHeading index="01" title="About me" />
            <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
              <Reveal>
                <p className="text-lg leading-relaxed text-foreground">
                  I am a {profile.degree} student. My interests are accounting, finance and
                  business operations.
                </p>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  I am still at the beginning. My Excel is basic and I have only started SQL, so
                  this page lists my skills at the level they really are.
                </p>
                <h3 className="mt-10 font-display text-2xl">Career objective</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  I am looking for an internship or entry-level role in accounting, finance or
                  business operations. I am a fresher and have not worked in a company yet.
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h3 className="font-display text-2xl">Education</h3>
                <dl className="mt-4 border-b border-border">
                  <Fact term="Degree">{profile.degree}</Fact>
                  <Fact term="College">
                    {profile.college ?? <Pending>College name to be added</Pending>}
                  </Fact>
                  <Fact term="Year">
                    {profile.year ?? <Pending>Year of study to be added</Pending>}
                  </Fact>
                  <Fact term="Interests">{profile.interests.join(", ")}</Fact>
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-border">
          <div className={section}>
            <SectionHeading index="02" title="Skills and current level" />
            <div className="grid gap-5 sm:grid-cols-2">
              {skills.map((s, i) => (
                <Reveal key={s.name} delay={i * 60}>
                  <article className="h-full rounded-sm border border-border bg-card p-6 md:p-7">
                    <p className={label}>{s.level}</p>
                    <h3 className="mt-3 font-display text-2xl">{s.name}</h3>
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
            <SectionHeading index="03" title="Certifications and learning" />
            <div className="border-b border-border">
              {certifications.map((c, i) => (
                <Reveal key={c.name} delay={i * 60}>
                  <article className="grid gap-3 border-t border-border py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
                    <div>
                      <h3 className="font-display text-3xl">{c.name}</h3>
                      <p className={`mt-2 ${label}`}>{c.issuer}</p>
                    </div>
                    <div>
                      <p className="leading-relaxed text-muted-foreground">{c.text}</p>
                      <p className="mt-4">
                        <Pending>Course name and date to be added</Pending>
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-border">
          <div className={section}>
            <SectionHeading index="04" title="Projects" />
            {profile.projects.length > 0 ? (
              <div className="border-b border-border">
                {profile.projects.map((p, i) => (
                  <Reveal key={p.title}>
                    <ProjectEntry project={p} index={i} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal>
                <div className="grid gap-8 border-y border-border py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
                  <div>
                    <p className="font-display text-3xl leading-snug">
                      No projects published yet.
                    </p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      My first one will appear here when it is finished.
                    </p>
                  </div>
                  <div>
                    <p className={label}>Each project will show</p>
                    <ul className="mt-4 grid gap-x-8 gap-y-2 text-muted-foreground sm:grid-cols-2">
                      {[
                        "What it was for",
                        "The problem it addressed",
                        "Tools I used",
                        "My contribution",
                        "A screenshot",
                        "What I learned",
                      ].map((item) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span aria-hidden className="h-px w-4 shrink-0 bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border bg-card">
          <div className={section}>
            <SectionHeading index="05" title="Contact" />
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                I am open to internships and entry-level roles in accounting, finance and
                business operations. Email is the best way to reach me.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {profile.email ? (
                  <a href={`mailto:${profile.email}`} className={primaryButton}>
                    <Mail aria-hidden className="size-4" /> {profile.email}
                  </a>
                ) : (
                  <span className={pendingButton}>
                    <Mail aria-hidden className="size-4" /> Email to be added
                  </span>
                )}
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryButton}
                  >
                    <Linkedin aria-hidden className="size-4" /> LinkedIn
                    <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span className={pendingButton}>
                    <Linkedin aria-hidden className="size-4" /> LinkedIn to be added
                  </span>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        {profile.brand} · {profile.name} · {profile.degree}
      </footer>
    </div>
  );
}
