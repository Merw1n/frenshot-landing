import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WaitlistModalProvider } from "@/context/WaitlistModalContext";
import { Hero } from "@/sections/Hero";
import { ThreePillars } from "@/sections/ThreePillars";
import { MiniDemo } from "@/sections/MiniDemo";
import { WhyJoinEarly } from "@/sections/WhyJoinEarly";
import { Roadmap } from "@/sections/Roadmap";
import { MissionsPreview } from "@/sections/MissionsPreview";
import { FutureFeatures } from "@/sections/FutureFeatures";
import { Faq } from "@/sections/Faq";
import { FinalCta } from "@/sections/FinalCta";
import { faqJsonLd } from "@/lib/seo";

type Props = {
  searchParams: Promise<{
    ref?: string;
    utm_source?: string;
    source?: string;
  }>;
};

export default async function HomePage({ searchParams }: Props) {
  const sp = await searchParams;

  const tFaq = await getTranslations("faq");
  const faqLd = faqJsonLd(
    Array.from({ length: 8 }, (_, i) => ({
      question: tFaq(`q${i + 1}` as Parameters<typeof tFaq>[0]),
      answer: tFaq(`a${i + 1}` as Parameters<typeof tFaq>[0]),
    })),
  );

  const initialReferral = sp.ref?.trim() ?? "";
  const initialSource = (sp.utm_source ?? sp.source)?.trim().slice(0, 64) ?? "";

  return (
    <WaitlistModalProvider initialReferral={initialReferral} initialSource={initialSource}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqLd }}
      />
      <Navbar />
      <main>
        <Hero initialReferral={initialReferral} initialSource={initialSource} />
        <ThreePillars />
        <MiniDemo />
        <WhyJoinEarly />
        <Roadmap />
        <FutureFeatures />
        <MissionsPreview />
        <Faq />
        <FinalCta initialReferral={initialReferral} initialSource={initialSource} />
      </main>
      <Footer />
    </WaitlistModalProvider>
  );
}
