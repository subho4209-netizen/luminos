"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode, useState, useEffect } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

/* ---------- Reveal: word/line scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Splits a headline into animated lines ---------- */
export function AnimatedHeadline({
  lines,
  className = "",
}: {
  lines: string[];
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <span ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{
              duration: 1,
              delay: i * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    setPos({ x: x * 0.28, y: y * 0.28 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section header with frame marker ---------- */
export function SectionHeader({
  frame,
  eyebrow,
  title,
  className = "",
}: {
  frame: string;
  eyebrow: string;
  title: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-6 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.3em] text-ember">
          {frame}
        </span>
        <span className="h-px w-10 bg-white/20" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <Reveal>
        <h2 className="display text-[13vw] leading-[0.86] md:text-[7vw]">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}

/* ---------- CTA link with magnetic + arrow ---------- */
export function CTALink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
}) {
  return (
    <Magnetic>
      <Link href={href} className={variant === "primary" ? "btn-primary" : "btn-ghost"}>
        {children}
        <FiArrowUpRight className="text-base" />
      </Link>
    </Magnetic>
  );
}

/* ---------- Infinite marquee ---------- */
export function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <div className={`flex w-max animate-marquee gap-16 ${className}`}>
        {doubled.map((it, i) => (
          <span key={i} className="whitespace-nowrap">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}
