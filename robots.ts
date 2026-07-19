"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiInstagram, FiStar } from "react-icons/fi";
import {
  STATS,
  PROJECTS,
  SERVICES,
  CLIENTS,
  TESTIMONIALS,
  AWARDS,
  TEAM,
  INSTAGRAM,
} from "@/lib/data";
import {
  Counter,
  Reveal,
  SectionHeader,
  CTALink,
  Marquee,
} from "./ui";

/* ============ STATS ============ */
export function StatsBand() {
  return (
    <section className="border-b border-white/10 bg-ink-950 py-20">
      <div className="container-x grid grid-cols-2 gap-y-12 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="text-center md:text-left">
              <div className="display text-6xl text-grade md:text-7xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {s.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============ FEATURED WORK ============ */
export function FeaturedWork() {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            frame="FR.01"
            eyebrow="Selected work"
            title={
              <>
                FEATURED
                <br />
                <span className="text-grade">PROJECTS</span>
              </>
            }
          />
          <CTALink href="/portfolio" variant="ghost">
            All projects
          </CTALink>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {PROJECTS.map((p, i) => {
            const span =
              p.size === "wide"
                ? "md:col-span-8"
                : p.size === "tall"
                ? "md:col-span-4 md:row-span-2"
                : "md:col-span-4";
            return (
              <Reveal key={p.slug} delay={(i % 3) * 0.08} className={span}>
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="group relative block h-full overflow-hidden rounded-2xl border border-white/10"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      p.size === "tall" ? "aspect-[3/4] md:h-full" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width:768px) 100vw, 60vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent opacity-90" />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="glass rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]">
                        {p.category}
                      </span>
                      <span className="grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-bone text-ink-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <FiArrowUpRight />
                      </span>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                        {p.client} · {p.year}
                      </p>
                      <h3 className="display mt-1 text-3xl md:text-4xl">
                        {p.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
export function ServicesOverview() {
  return (
    <section className="border-y border-white/10 bg-ink-900/40 py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16">
          <SectionHeader
            frame="FR.02"
            eyebrow="What we do"
            title={
              <>
                A FULL-STACK
                <br />
                <span className="text-grade">CREATIVE STUDIO</span>
              </>
            }
          />
        </div>

        <div className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.n}
              href="/services"
              className="group relative border-b border-white/10 p-8 transition-colors hover:bg-white/[0.03] sm:[&:nth-child(2n)]:border-l lg:[&:nth-child(2n)]:border-l-0 lg:[&:not(:nth-child(3n+1))]:border-l"
            >
              <div className="mb-16 flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-ember">
                  {s.n}
                </span>
                <s.icon className="text-2xl text-muted transition-colors group-hover:text-bone" />
              </div>
              <h3 className="display text-3xl transition-colors group-hover:text-grade">
                {s.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                {s.blurb}
              </p>
              <FiArrowUpRight className="absolute bottom-8 right-8 text-lg text-muted opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ CLIENTS MARQUEE ============ */
export function ClientLogos() {
  return (
    <section className="py-20">
      <div className="container-x mb-10 text-center">
        <p className="eyebrow">Trusted by category leaders</p>
      </div>
      <div className="space-y-6">
        <Marquee
          items={CLIENTS}
          className="display text-5xl text-bone/40 md:text-7xl"
        />
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
export function Testimonials() {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16">
          <SectionHeader
            frame="FR.03"
            eyebrow="In their words"
            title={
              <>
                WHAT CLIENTS
                <br />
                <span className="text-grade">SAY</span>
              </>
            }
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="glass flex h-full flex-col justify-between rounded-2xl p-8">
                <div className="mb-8 flex gap-1 text-ember">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <FiStar key={k} className="fill-ember" />
                  ))}
                </div>
                <blockquote className="text-lg leading-relaxed text-bone/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-medium text-bone">{t.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ AWARDS ============ */
export function Awards() {
  return (
    <section className="border-y border-white/10 bg-ink-900/40 py-24">
      <div className="container-x">
        <div className="mb-12 flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.3em] text-ember">
            FR.04
          </span>
          <span className="h-px w-10 bg-white/20" />
          <span className="eyebrow">Recognition</span>
        </div>
        <div className="divide-y divide-white/10">
          {AWARDS.map((a) => (
            <Reveal key={a.name}>
              <div className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-grade">
                <span className="display text-3xl md:text-5xl">{a.name}</span>
                <span className="hidden flex-1 border-b border-dashed border-white/15 md:block" />
                <span className="text-sm text-muted">{a.detail}</span>
                <span className="font-mono text-sm text-bone">{a.year}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ TEAM PREVIEW ============ */
export function TeamPreview() {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            frame="FR.05"
            eyebrow="The people"
            title={
              <>
                MADE BY
                <br />
                <span className="text-grade">HUMANS</span>
              </>
            }
          />
          <CTALink href="/about" variant="ghost">
            Meet the studio
          </CTALink>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <div className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(max-width:768px) 50vw, 25vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
                </div>
                <h3 className="mt-4 font-medium text-bone">{m.name}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {m.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ INSTAGRAM ============ */
export function InstagramFeed() {
  return (
    <section className="border-t border-white/10 pb-8 pt-24">
      <div className="container-x mb-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <FiInstagram className="text-2xl" />
          <span className="display text-3xl">@LUMEN.STUDIO</span>
        </div>
        <a
          href="#"
          className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-bone"
        >
          Follow →
        </a>
      </div>
      <div className="container-x grid grid-cols-3 gap-3 md:grid-cols-6">
        {INSTAGRAM.map((src, i) => (
          <a
            key={i}
            href="#"
            className="group relative aspect-square overflow-hidden rounded-xl"
          >
            <Image
              src={src}
              alt="Instagram post"
              fill
              sizes="16vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 grid place-items-center bg-ink-950/60 opacity-0 transition-opacity group-hover:opacity-100">
              <FiInstagram className="text-xl" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
