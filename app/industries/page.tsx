import NavBar from "@/components/NavBar";
import ServicesGrid from "@/components/IndustryGrid";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Services — BizOps",
  description:
    "Agribusiness, agroprocessing, HR & workforce management, industrial manufacturing. Built around the way you operate.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <NavBar />
      <section className="pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-blue-600 tracking-wide uppercase mb-3">
              Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              Built around the way you operate.
            </h1>
            <p className="mt-5 text-lg text-gray-500 leading-relaxed">
              Every system we ship is scoped for your workflows, your vocabulary,
              your reporting cadence. We don&apos;t sell modules — we build the
              system your operation actually needs.
            </p>
          </div>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-6">
        <ServicesGrid bare />
      </div>
      <div className="h-16" />
      <CTA />
      <Footer />
    </main>
  );
}
