import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Reveal } from "@/components/ui";
import { CLIENTS, TESTIMONIALS } from "@/lib/data";
import { FiStar } from "react-icons/fi";

export const metadata: Metadata = { title: "Clients" };

const SECTORS = ["Automotive", "Beauty & Wellness", "Technology", "Fashion", "Hospitality", "Finance", "Entertainment", "Consumer Goods"];

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title={["BRANDS", "WHO", "TRUST US."]}
        intro="From challenger startups to global category leaders, we build long-term creative partnerships — not one-off transactions."
      />

      <section className="container-x pb-24">
        <div className="grid grid-cols-2 gap-px border border-white/10 md:grid-cols-4">
          {CLIENTS.map((c) => (
            <div key={c} className="grid aspect-[3/2] place-items-center bg-ink-950 transition-colors hover:bg-white/[0.03]">
              <span className="display text-3xl text-bone/50 transition-colors hover:text-grade">{c}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40 py-24">
        <div className="container-x">
          <span className="eyebrow">Sectors we know</span>
          <div className="mt-8 flex flex-wrap gap-3">
            {SECTORS.map((s) => (
              <span key={s} className="glass rounded-full px-5 py-2.5 text-sm">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-28">
        <h2 className="display mb-16 text-6xl md:text-8xl">KIND WORDS</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="glass flex h-full flex-col justify-between rounded-2xl p-8">
                <div className="mb-8 flex gap-1 text-ember">
                  {Array.from({ length: 5 }).map((_, k) => <FiStar key={k} className="fill-ember" />)}
                </div>
                <blockquote className="text-lg leading-relaxed text-bone/90">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-medium">{t.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
