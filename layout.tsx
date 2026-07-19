import Hero from "@/components/Hero";
import {
  StatsBand,
  FeaturedWork,
  ServicesOverview,
  ClientLogos,
  Testimonials,
  Awards,
  TeamPreview,
  InstagramFeed,
} from "@/components/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <FeaturedWork />
      <ServicesOverview />
      <ClientLogos />
      <Testimonials />
      <Awards />
      <TeamPreview />
      <InstagramFeed />
    </>
  );
}
