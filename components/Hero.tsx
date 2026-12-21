"use client";

import LiveTicker from "./LiveTicker";
import CtaButton, { WhatsAppCta } from "./CtaButton";

interface HeroProps {
  tickerStats: { label: string; value: number; suffix?: string }[];
}

export default function Hero({ tickerStats }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col bg-gradient-to-b from-gray-50/80 via-white to-white">
      {/* Background grid pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50/40 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 mb-6 animate-fade-up">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                <span className="text-xs font-semibold text-blue-700 tracking-wide uppercase">
                  The next generation of ERP
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-gray-900 leading-[1.12] font-[family-name:var(--font-display)] animate-fade-up animation-delay-100">
                Put AI to work for your business{" "}
                <span className="text-blue-600">with BizOps.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-gray-500 leading-relaxed max-w-xl animate-fade-up animation-delay-200">
                Ask your system questions in plain language. Get instant answers
                about financials, operations, and performance — no digging
                through dashboards or waiting for reports.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up animation-delay-300">
                <CtaButton label="Book a 30-min discovery call" href="/book" variant="primary" />
                <CtaButton label="See how we built FarmIQ" href="/case-studies/karakuta" variant="secondary" />
              </div>

              <div className="mt-4 animate-fade-up animation-delay-300">
                <WhatsAppCta label="Or message us on WhatsApp →" />
              </div>
            </div>

            {/* Right: AI chat mockup */}
            <div className="hidden lg:block animate-fade-up animation-delay-200">
              <AIChatMockup />
            </div>
          </div>
        </div>
      </div>

      {/* Live ticker */}
      <div className="relative border-t border-gray-200/60 bg-gray-50/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 pt-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                Live from our database
              </p>
            </div>
          </div>
        </div>
        <div className="py-4">
          <LiveTicker stats={tickerStats} />
        </div>
      </div>
    </section>
  );
}

/* ─── AI Chat Mockup ─── */
function AIChatMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-blue-100/40 blur-2xl" />

      <div className="relative bg-white border border-gray-200 shadow-xl shadow-gray-200/50 overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-gray-100 bg-gray-50/80">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <span className="ml-3 text-[11px] font-medium text-gray-400">BizOps AI Assistant</span>
        </div>

        {/* Chat body */}
        <div className="p-5 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-blue-700">S</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-gray-900">Sarah Kimani</span>
                <span className="text-[10px] text-gray-400">COO</span>
              </div>
              <div className="bg-gray-100 px-4 py-2.5">
                <p className="text-sm text-gray-700 leading-relaxed">
                  Are we meeting key financial targets this week? Show me margin per kg across all farms.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-gray-900">BizOps AI</span>
                <span className="text-[10px] text-emerald-600 font-medium">● Live</span>
              </div>
              <div className="bg-blue-50 border border-blue-100 px-4 py-2.5">
                <p className="text-sm text-gray-700 leading-relaxed">
                  This week&apos;s margin per kg across all farms:
                </p>
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Mulindi Farm</span>
                    <span className="font-semibold text-gray-900">$2.14/kg</span>
                    <span className="text-emerald-600 text-[10px]">▲ 8%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Gatsibo Farm</span>
                    <span className="font-semibold text-gray-900">$1.87/kg</span>
                    <span className="text-emerald-600 text-[10px]">▲ 3%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Musha Farm</span>
                    <span className="font-semibold text-gray-900">$1.62/kg</span>
                    <span className="text-red-500 text-[10px]">▼ 2%</span>
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-gray-500">
                  Overall you&apos;re 4% above target. Musha dipped due to Tuesday&apos;s rain delay — recovered Thursday.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-[10px] text-gray-400">Sarah is typing...</span>
          </div>
        </div>

        {/* Input bar */}
        <div className="border-t border-gray-100 px-4 py-3 flex items-center gap-3">
          <div className="flex-1 bg-gray-50 border border-gray-200 px-3.5 py-2 text-xs text-gray-400">
            Ask anything about your operations...
          </div>
          <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
