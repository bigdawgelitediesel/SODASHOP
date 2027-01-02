import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { leanOnMeInitiatives } from "@/lib/data";
import { PageHero, SectionTitle } from "@/components/ui";

export const metadata: Metadata = pageMeta(
  "/lean-on-me",
  "Lean on Me: Giving Back in Rapid City",
  "Lean on Me is the heart behind The Jukebox Soda Shop: food drives and community initiatives with local partners in Rapid City, SD.",
);

export default function LeanOnMePage() {
  const active = leanOnMeInitiatives.filter((i) => i.status === "active");
  const past = leanOnMeInitiatives.filter((i) => i.status === "completed");

  return (
    <>
      <PageHero eyebrow="The heart behind the Jukebox" title="Lean on Me" blurb="Giving back to the community that keeps the music playing, one drive at a time." tone="teal" />

      <section className="mx-auto max-w-5xl px-4 py-16 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center">
        <Image src="/img/lean-on-me-logo.webp" alt="Lean on Me: the heart behind The Jukebox Soda Shop" width={564} height={348} className="w-full max-w-sm mx-auto h-auto" />
        <div className="text-lg text-ink/85 space-y-4">
          <p>
            Rapid City has always had our back, so we want to have yours. <strong>Lean on Me</strong> is how The Jukebox Soda Shop gives back:
            food drives, fundraisers, and partnerships with local schools and organizations.
          </p>
          <p>
            You can always help by bringing donations to the trailer, giving at the window, or chipping in online when a drive is running.
            No purchase is ever needed to give.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/tour" className="btn btn-red">Find the Trailer</Link>
            <Link href="/contact?subject=Lean%20on%20Me%20partnership" className="btn btn-white">Partner With Us</Link>
          </div>
        </div>
      </section>

      {active.length > 0 && (
        <section className="bg-yellow-soft border-y-4 border-ink">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <SectionTitle kicker="Happening now" title="Current Initiatives" />
            <div className="mt-10 space-y-8">{active.map((i) => <InitiativeCard key={i.title} i={i} />)}</div>
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-16">
          <SectionTitle kicker="Thank you, Jukebox Fam" title="What We've Done Together" />
          <div className="mt-10 space-y-8">{past.map((i) => <InitiativeCard key={i.title} i={i} />)}</div>
        </section>
      )}
    </>
  );
}

function InitiativeCard({ i }: { i: (typeof leanOnMeInitiatives)[number] }) {
  return (
    <article className="card overflow-hidden grid md:grid-cols-2 items-center">
      <Image src={i.image} alt={i.imageAlt} width={1122} height={1402} className="w-full h-auto border-b-3 md:border-b-0 md:border-r-3 border-ink" />
      <div className="p-6 md:p-10">
        <div className="flex flex-wrap gap-2">
          <span className={`pill ${i.status === "active" ? "bg-red text-white" : "bg-teal text-white"}`}>{i.status === "active" ? "Happening now" : "Completed"}</span>
          <span className="pill bg-yellow text-ink">{i.dates}</span>
        </div>
        <h3 className="font-display text-3xl md:text-4xl mt-3 leading-tight">{i.title}</h3>
        <p className="font-script text-xl text-teal-2 mt-1">with {i.partner}</p>
        <p className="text-ink/75 text-lg mt-4">{i.summary}</p>
        {i.results && (
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {i.results.map((r) => (
              <div key={r.label} className="bg-cream border-2 border-ink rounded-xl px-4 py-3 text-center">
                <dt className="sr-only">{r.label}</dt>
                <dd className="font-display text-3xl text-red">{r.value}</dd>
                <dd className="text-ink/70 text-sm">{r.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
