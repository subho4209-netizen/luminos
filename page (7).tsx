import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS } from "@/lib/data";
import { FiArrowLeft } from "react-icons/fi";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return { title: p ? p.title : "Article" };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article className="pt-40">
      <div className="container-x max-w-3xl">
        <Link href="/blog" className="mb-10 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-bone">
          <FiArrowLeft /> All articles
        </Link>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="text-ember">{p.category}</span> · {p.date} · {p.read}
        </div>
        <h1 className="display mt-5 text-5xl leading-[0.92] md:text-7xl">{p.title}</h1>
      </div>

      <div className="container-x my-14">
        <div className="relative aspect-[21/9] overflow-hidden rounded-3xl border border-white/10">
          <Image src={p.image} alt={p.title} fill sizes="100vw" priority className="object-cover" />
        </div>
      </div>

      <div className="container-x max-w-3xl space-y-6 pb-32 text-lg leading-relaxed text-bone/80">
        <p className="text-2xl leading-snug text-bone">{p.excerpt}</p>
        <p>Every project begins with a question that has nothing to do with cameras: what does this brand need people to feel, and what would make them feel it? The tools — film, CGI, aerial, generative — are answers, not starting points.</p>
        <p>In practice, that means we spend a disproportionate amount of time before the shoot. Treatments get argued over. Lookboards get rebuilt. Previz gets thrown out. By the time a crew is on set, the film already exists in our heads frame for frame; the shoot is simply the act of catching it.</p>
        <h2 className="display pt-6 text-3xl text-bone">Craft is a series of small decisions</h2>
        <p>No single choice makes a film cinematic. It&apos;s the accumulation of a hundred quiet, correct decisions — the focal length, the fall-off of a light, the beat you hold one frame longer than feels comfortable. Get enough of them right and the work stops looking like content and starts feeling like cinema.</p>
        <p>That&apos;s the standard we hold every project to, whether it lives on a cinema screen or a phone held sideways on a train. The screen changes. The intent doesn&apos;t.</p>
      </div>

      <div className="border-t border-white/10 py-16 text-center">
        <p className="eyebrow mb-4">Keep reading</p>
        <Link href="/blog" className="display text-4xl transition-colors hover:text-grade md:text-6xl">MORE FROM THE JOURNAL →</Link>
      </div>
    </article>
  );
}
