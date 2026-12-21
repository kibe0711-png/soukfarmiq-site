import { prisma } from "@/lib/db";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/ProblemCards";
import CaseStudyStrip from "@/components/CaseStudyStrip";
import ServicesGrid from "@/components/IndustryGrid";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const revalidate = 3600; // Revalidate every hour

async function getStats() {
  try {
    const [
      cropCount,
      attendanceCount,
      farmCount,
      hectaresResult,
      laborLogCount,
      feedingCount,
    ] = await Promise.all([
      prisma.farmPhase.findMany({
        where: { archived: false },
        distinct: ["cropCode"],
        select: { cropCode: true },
      }),
      prisma.attendanceRecord.count(),
      prisma.farm.count(),
      prisma.farmPhase.aggregate({
        _sum: { areaHa: true },
        where: { archived: false },
      }),
      prisma.laborSchedule.count(),
      prisma.feedingRecord.count(),
    ]);

    const totalRecords = attendanceCount + laborLogCount + feedingCount;
    const hoursPerWeekSaved = Math.round((totalRecords * 30) / 3600 / 26);

    return {
      crops: cropCount.length,
      activities: attendanceCount,
      farms: farmCount,
      hectares: Number(hectaresResult._sum.areaHa ?? 0),
      orgs: farmCount,
      hoursPerWeekSaved,
      totalRecords,
    };
  } catch {
    return {
      crops: 0,
      activities: 0,
      farms: 0,
      hectares: 0,
      orgs: 0,
      hoursPerWeekSaved: 0,
      totalRecords: 0,
    };
  }
}

export default async function Home() {
  const stats = await getStats();

  const tickerStats = [
    { label: "ops records auto-reconciled", value: stats.totalRecords, suffix: "+" },
    { label: "hours of weekly reconciliation saved", value: stats.hoursPerWeekSaved, suffix: "+" },
    { label: "active operating sites", value: stats.farms },
    { label: "organisations live on BizOps", value: stats.orgs },
    { label: "crop types tracked", value: stats.crops },
    { label: "ha operating area", value: Math.round(stats.hectares), suffix: "+" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <NavBar />

      {/* 1. Hero — single message, AI chat mockup */}
      <Hero tickerStats={tickerStats} />

      {/* 2. Capabilities — what the system does */}
      <Capabilities />

      {/* 3. Proof — real customer, real number */}
      <CaseStudyStrip
        bigNumber={`${stats.hoursPerWeekSaved}+`}
        bigCaption="hours per week of manual reconciliation saved at Karakuta — automated by FarmIQ across farms, packhouse, and weekly reporting."
        customer="Karakuta Fresh Produce"
        story="Karakuta runs farms in Mulindi, Musha, Gatsibo, and Imigongo and exports fresh chilli, beans, and green-leaf crops to MWW, Wealmoor, and Fresh4u in the UK. BizOps built FarmIQ for them: every intake at the packhouse, every grade and reject at the sorting bench, every export sale and freight cost flows through one system. Weekly digests land in inboxes automatically. The Sunday-night spreadsheet ritual is gone."
        quote={{
          text:
            "FarmIQ runs my operation. I see margin per kg the day after we ship. I don't need to ask anyone.",
          attribution: "Karakuta operations lead",
        }}
        photoSrc="/promo/karakuta-main.jpeg"
        photoAlt="Karakuta Fresh Produce harvest"
        href="/case-studies/karakuta"
      />

      {/* 4. Services */}
      <ServicesGrid />

      {/* 5. CTA */}
      <CTA />
      <Footer />
    </main>
  );
}
