import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { RatingPlayground } from "@/components/landing/RatingPlayground";
import { HeroSection } from "@/sections/HeroSection";
import { ThreePillarsSection } from "@/sections/ThreePillarsSection";
import { MiniDemoSection } from "@/sections/MiniDemoSection";
import { WhyJoinEarlySection } from "@/sections/WhyJoinEarlySection";
import { RoadmapSection } from "@/sections/RoadmapSection";
import { MissionsPreviewSection } from "@/sections/MissionsPreviewSection";
import { LeaderboardPreviewSection } from "@/sections/LeaderboardPreviewSection";
import { FaqSection } from "@/sections/FaqSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ThreePillarsSection />
        <MiniDemoSection />
        <WhyJoinEarlySection />
        <div className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
          <RatingPlayground consensus={7.9} />
        </div>
        <RoadmapSection />
        <MissionsPreviewSection />
        <LeaderboardPreviewSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
