import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { CTALink } from "@/components/ui";
import { FiArrowLeft } from "react-icons/fi";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return { title: p ? p.title : "Case study" };
}

export default async function CaseStudy(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = PROJECTS.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative h-[80svh] min-h-[560px] w-full overflow-hidden">
        <Image src={p.image} alt={p.title} fill sizes="100vw" priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-ink-950/50" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-14">
          <Link href="/portfolio" className="mb-8 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-bone">
            <FiArrowLeft /> Back to work
          </Link>
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ember">{p.category} · {p.year}</p>
          <h1 className="display mt-3 text-[13vw] leading-[0.85] md:text-[8vw]">{p.title}</h1>
        </div>
      </section>

      <section className="container-x grid gap-12 py-24 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="display text-4xl md:text-5xl">THE BRIEF</h2>
          <p className="mt-6 text-lg leading-relaxed text-bone/75">
            {p.client} came to us needing to reintroduce themselves to a market that had stopped paying attention. The goal wasn&apos;t a video — it was a shift in perception. We built a cinematic world around the product, directed a film with the pacing of a feature trailer, and cut it for every screen it would live on.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-bone/75">
            From concept to final grade, the entire production ran through our studio: direction, cinematography, CGI, sound design, and post — no handoffs, no compromise.
          </p>
        </div>
        <aside className="space-y-6">
          {[["Client", p.client], ["Category", p.category], ["Year", p.year], ["Deliverables", "Film · Social cutdowns · Stills"], ["Role", "Concept → Delivery"]].map(([k, v]) => (
            <div key={k} className="border-t border-white/10 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{k}</p>
              <p className="mt-1 text-bone">{v}</p>
            </div>
          ))}
        </aside>
      </section>

      <section className="container-x space-y-5 pb-24">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-white/10">
          <Image src={p.image} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {others.slice(0,2).map((o) => (
            <div key={o.slug} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
              <Image src={o.image} alt="" fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 py-24">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="display text-5xl md:text-6xl">NEXT PROJECTS</h2>
            <CTALink href="/portfolio" variant="ghost">All work</CTALink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/portfolio/${o.slug}`} className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
                <Image src={o.image} alt={o.title} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{o.category}</p>
                  <h3 className="display text-2xl">{o.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
