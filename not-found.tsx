import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Reveal, CTALink } from "@/components/ui";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services" };

const PROCESS = [
  { n: "01", t: "Discover", d: "We interrogate the brief, the brand, and the business goal until we find the idea worth filming." },
  { n: "02", t: "Develop", d: "Treatments, boards, and previz. We design the look and lock the plan before a single light goes up." },
  { n: "03", t: "Produce", d: "On set or in-engine, our crews capture with precision. Multi-cam, drone, CGI, virtual production." },
  { n: "04", t: "Deliver", d: "Edit, grade, sound, VFX, and versioning for every platform — from cinema to a 9:16 feed." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title={["EVERYTHING", "IN ONE", "STUDIO."]}
        intro="Twelve disciplines under one roof — so your idea never has to change hands, lose momentum, or get lost in translation between vendors."
      />

      <section className="container-x pb-8">
        <div className="grid grid-cols-1 border-t border-white/10 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Reveal key={s.n}>
              <div className="group flex gap-6 border-b border-white/10 p-8 transition-colors hover:bg-white/[0.03] md:[&:nth-child(2n)]:border-l">
                <s.icon className="mt-1 shrink-0 text-3xl text-ember" />
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-muted">{s.n}</span>
                    <h3 className="display text-3xl transition-colors group-hover:text-grade">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.blurb}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40 py-28">
        <div className="container-x">
          <div className="mb-16">
            <span className="eyebrow">How we work</span>
            <h2 className="display mt-4 text-6xl md:text-8xl">THE PROCESS</h2>
          </div>
          <div className="grid gap-px border border-white/10 md:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.n} className="bg-ink-950 p-8">
                <span className="display text-6xl text-grade">{p.n}</span>
                <h3 className="display mt-6 text-2xl">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-28 text-center">
        <h2 className="display mx-auto max-w-3xl text-5xl md:text-7xl">GOT A PROJECT THAT NEEDS ALL OF THE ABOVE?</h2>
        <div className="mt-10 flex justify-center">
          <CTALink href="/contact">Let&apos;s talk</CTALink>
        </div>
      </section>
    </>
  );
}
