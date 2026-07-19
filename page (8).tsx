import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Reveal } from "@/components/ui";
import { POSTS } from "@/lib/data";

export const metadata: Metadata = { title: "Journal" };

export default function BlogPage() {
  const [feature, ...rest] = POSTS;
  return (
    <>
      <PageHeader
        eyebrow="The journal"
        title={["NOTES", "ON THE", "CRAFT."]}
        intro="Essays on film, technology, and the business of making things people can't look away from."
      />

      <section className="container-x pb-16">
        <Link href={`/blog/${feature.slug}`} className="group grid gap-8 border-t border-white/10 pt-12 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
            <Image src={feature.image} alt={feature.title} fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" priority />
          </div>
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="text-ember">{feature.category}</span> · {feature.date} · {feature.read}
            </div>
            <h2 className="display mt-4 text-5xl leading-[0.9] md:text-6xl">{feature.title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-bone/70">{feature.excerpt}</p>
            <span className="mt-6 inline-block font-mono text-[12px] uppercase tracking-[0.16em] text-bone">Read article →</span>
          </div>
        </Link>
      </section>

      <section className="container-x pb-32">
        <div className="grid gap-x-6 gap-y-14 border-t border-white/10 pt-14 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10">
                  <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <span className="text-ember">{p.category}</span> · {p.date}
                </div>
                <h3 className="display mt-3 text-2xl leading-tight transition-colors group-hover:text-grade">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
