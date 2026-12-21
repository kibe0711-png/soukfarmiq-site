import Link from "next/link";

interface Service {
  name: string;
  description: string;
  href: string;
  primary?: boolean;
}

const services: Service[] = [
  {
    name: "Agribusiness & Agroprocessing",
    description:
      "Farm-to-export digitisation — intake, grading, labour, packhouse, and P&L per kg. One system from the field to the buyer.",
    href: "/services/agribusiness",
    primary: true,
  },
  {
    name: "HR & Workforce Management",
    description:
      "Attendance, shift scheduling, payroll reconciliation, and labour cost tracking across distributed teams and sites.",
    href: "/services/hr",
  },
  {
    name: "Industrial Manufacturing",
    description:
      "BOM, work-in-progress, line output, scrap tracking, and finished-goods inventory. Real-time visibility from raw input to dispatch.",
    href: "/services/manufacturing",
  },
];

interface ServicesGridProps {
  bare?: boolean;
}

export default function ServicesGrid({ bare }: ServicesGridProps) {
  return (
    <section className={bare ? "" : "py-16 sm:py-24 bg-gray-50/70"}>
      <div className={bare ? "" : "max-w-6xl mx-auto px-6"}>
        {!bare && (
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-blue-700 tracking-widest uppercase mb-3">
              Services
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight font-[family-name:var(--font-display)]">
              Built around the way you operate.
            </h2>
            <p className="mt-3 text-base text-gray-500">
              Every system we ship is scoped for your workflows, your vocabulary,
              your reporting cadence.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s) => (
            <Link
              key={s.name}
              href={s.href}
              className={`group p-5 sm:p-6 border flex flex-col hover:shadow-sm transition-all ${
                s.primary
                  ? "bg-blue-50 border-blue-200 hover:border-blue-300"
                  : "bg-white border-gray-200/80 hover:border-gray-300"
              }`}
            >
              {s.primary && (
                <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-widest mb-2">
                  Primary
                </span>
              )}
              <h3 className="text-sm font-semibold text-gray-900 leading-tight font-[family-name:var(--font-display)]">
                {s.name}
              </h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed flex-1">
                {s.description}
              </p>
              <span className="mt-4 text-xs font-medium text-blue-600 group-hover:text-blue-700 transition-colors">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
