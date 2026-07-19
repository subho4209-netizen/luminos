"use client";

import Link from "next/link";
import {
  FiInstagram,
  FiYoutube,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";
import { NAV } from "@/lib/data";
import { AnimatedHeadline, Magnetic } from "./ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950 pt-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-6">Have a story worth telling?</p>
            <h2 className="display text-[16vw] leading-[0.82] md:text-[9vw]">
              <AnimatedHeadline lines={["LET'S MAKE", "SOMETHING"]} />
              <span className="text-grade">
                <AnimatedHeadline lines={["CINEMATIC."]} />
              </span>
            </h2>
          </div>
          <Magnetic>
            <Link
              href="/contact"
              className="grid h-36 w-36 shrink-0 place-items-center rounded-full bg-grade text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink-950 md:h-44 md:w-44"
            >
              Start
              <br />a project
              <FiArrowUpRight className="mt-1 text-lg" />
            </Link>
          </Magnetic>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-10 border-t border-white/10 py-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="display text-2xl">LUMEN</span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A cinematic production studio building brand worlds across film,
              CGI, and everything in between.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5">Menu</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-muted transition-colors hover:text-bone"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Studio</p>
            <ul className="space-y-3 text-sm text-muted">
              <li>hello@lumen.studio</li>
              <li>+1 (415) 555-0199</li>
              <li>
                12 Warehouse Row
                <br />
                Los Angeles, CA
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Social</p>
            <div className="flex gap-3">
              {[FiInstagram, FiYoutube, FiLinkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-muted transition-colors hover:border-white/40 hover:text-bone"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:flex-row">
          <span>© {new Date().getFullYear()} Lumen Studio</span>
          <span>Los Angeles · London · Tokyo</span>
          <span>Crafted with intent</span>
        </div>
      </div>
    </footer>
  );
}
