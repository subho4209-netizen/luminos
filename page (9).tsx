import Link from "next/link";
import { CTALink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center pt-32 text-center">
      <div className="container-x">
        <p className="eyebrow mb-6">Error 404 · Frame not found</p>
        <h1 className="display text-[26vw] leading-none text-grade md:text-[16vw]">404</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-bone/70">
          This scene didn&apos;t make the final cut. Let&apos;s get you back to something worth watching.
        </p>
        <div className="mt-10 flex justify-center">
          <CTALink href="/">Back to home</CTALink>
        </div>
      </div>
    </section>
  );
}
