"use client";

import { ReactNode } from "react";
import { AnimatedHeadline } from "./ui";

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string[];
  intro?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pb-16 pt-44 md:pt-52">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[80vw] -translate-x-1/2 rounded-full bg-grade-soft blur-[120px]" />
      <div className="container-x">
        <div className="mb-6 flex items-center gap-4">
          <span className="h-2 w-2 rounded-full bg-ember" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="display text-[16vw] leading-[0.82] md:text-[10vw]">
          <AnimatedHeadline lines={title} />
        </h1>
        {intro && (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone/70">
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}
