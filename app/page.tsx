import Link from "next/link";
import { projects } from "@/lib/projects";

const credentials = [
  "MPA",
  "PMP",
  "CompTIA Security+",
  "CompTIA Network+",
  "Anthropic AI Fluency",
  "Oracle Cloud AI Foundations",
  "Amateur Extra (NY0E)",
  "FAA Part 107",
];

const approach = [
  {
    title: "Start with the work, not the tool.",
    body: "Find the task people already repeat, then ask whether AI helps with it at all.",
  },
  {
    title: "Rules before rollout.",
    body: "Decide which data is allowed where, and which tools are approved, before anyone pastes anything.",
  },
  {
    title: "Test against a baseline.",
    body: "I tested a model against a plain keyword baseline on 13 real past decisions. The model tied it, so I didn't ship it.",
  },
  {
    title: "Teach until people don't need me.",
    body: "The goal is people who use the tool well without me in the room.",
  },
];

const pickedSlugs = [
  "agent-infrastructure",
  "jevscreen",
  "qrzready",
  "guest-guidebook",
];

function teaser(text: string): string {
  const first = text.split(". ")[0];
  return first.endsWith(".") ? first : `${first}.`;
}

export default function HomePage() {
  const picks = pickedSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <div className="mx-auto max-w-site px-6">
      {/* Hero */}
      <section className="py-20 sm:py-28">
        <div className="grid gap-8 sm:grid-cols-[minmax(0,42rem)_auto] sm:gap-14">
          <div>
            <p className="eyebrow">
              Steve Ward · AI adoption and enablement · Kansas City, MO
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl sm:leading-tight">
              AI adoption is{" "}
              <span className="mark-hilite">a teaching problem</span>. I have
              been teaching for fifteen years.
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-graphite">
              I taught in Korean university lecture halls and ran more than
              55 corporate workshops. Today I work in health IT on the VA EHR
              modernization at Oracle Health. On my own time I build working
              AI tools by directing coding agents. My approach is the same each
              time: map the work first, set the data rules, test against a
              baseline, and teach until people don&apos;t need me.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/steve.jpg"
            alt="Steve Ward"
            width={208}
            height={208}
            className="order-first h-40 w-40 rounded-full border border-rule object-cover sm:order-none sm:h-52 sm:w-52"
            style={{ objectPosition: "center 25%" }}
          />
        </div>
        <div className="mt-8">
          <Link href="/work" className="link-underline font-medium">
            Browse the course catalog
          </Link>
        </div>
      </section>

      {/* How I approach AI adoption */}
      <section aria-labelledby="approach" className="pb-16">
        <h2 id="approach" className="eyebrow mb-2">
          How I approach AI adoption
        </h2>
        <ol className="mt-4 grid gap-x-10 gap-y-6 border-y border-rule py-6 sm:grid-cols-2">
          {approach.map((a, i) => (
            <li key={a.title} className="grid grid-cols-[2rem_1fr] gap-2">
              <span className="eyebrow pt-1">{i + 1}</span>
              <span>
                <span className="font-display text-lg font-semibold leading-snug">
                  {a.title}
                </span>
                <span className="mt-1 block text-graphite">{a.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Selected work: a short teaser, not a rerun of the catalog */}
      <section aria-labelledby="selected-work">
        <h2 id="selected-work" className="eyebrow mb-2">
          Selected work
        </h2>
        <ul className="mt-4 border-y border-rule">
          {picks.map((p) => (
            <li key={p.slug} className="border-b border-rule last:border-b-0">
              <Link
                href={`/work/${p.slug}`}
                className="group grid gap-1 py-5 sm:grid-cols-[7rem_1fr] sm:gap-4"
              >
                <span className="eyebrow pt-1">{p.code}</span>
                <span>
                  <span className="font-display text-xl font-semibold leading-snug transition-colors group-hover:text-ballpoint">
                    {p.title}
                  </span>
                  <span className="mt-1 block max-w-prose text-graphite">
                    {teaser(p.oneLiner)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/work"
          className="group mt-10 flex flex-wrap items-center justify-between gap-4 border-2 border-ink px-6 py-6 transition-colors hover:bg-hilite/40"
        >
          <span>
            <span className="font-display text-xl font-semibold leading-snug">
              {projects.length} projects in the full course catalog
            </span>
            <span className="mt-1 block max-w-prose text-graphite">
              Agents &amp; software, learning systems, rental tools, media.
              Each one with the story of how it was built and what it taught.
            </span>
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ballpoint group-hover:underline">
            Browse the catalog →
          </span>
        </Link>
      </section>

      {/* Proof strip */}
      <section className="py-14">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-graphite">
          {credentials.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
