"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { PROJECTS } from "@/lib/data";

export default function PortfolioGrid() {
  const cats = useMemo(() => {
    const base = PROJECTS.map((p) => p.category.split(" · ")[0]);
    return ["All", ...Array.from(new Set(base))];
  }, []);
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.startsWith(active));

  return (
    <section className="container-x pb-32">
      <div className="mb-12 flex flex-wrap gap-3 border-t border-white/10 pt-8">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
              active === c
                ? "border-transparent bg-bone text-ink-950"
                : "border-white/15 text-muted hover:border-white/40 hover:text-bone"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href={`/portfolio/${p.slug}`}
                className="group relative block overflow-hidden rounded-2xl border border-white/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <span className="grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-bone text-ink-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <FiArrowUpRight />
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {p.client} · {p.category} · {p.year}
                    </p>
                    <h3 className="display mt-1 text-3xl md:text-4xl">
                      {p.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
