import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  FileCheck,
  Globe2,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Reliable Support",
    text: "Service delivery built around dependability, readiness, and clear communication.",
  },
  {
    icon: Target,
    title: "Mission Alignment",
    text: "Solutions structured around agency needs, operational goals, and procurement expectations.",
  },
  {
    icon: FileCheck,
    title: "Procurement Clarity",
    text: "Clear service categories and capabilities that help buyers evaluate fit quickly.",
  },
];

const highlights = [
  "Multi-division federal service structure",
  "Technology, facilities, healthcare, and logistics support",
  "Built for government buyers and prime contractors",
];

export default function About() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden px-5 py-20 md:py-28">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
              About Skinny Corp
            </p>

            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
              A multi-division federal services company built for mission
              support.
            </h1>
          </div>

          <div>
            <p className="text-xl leading-9 text-slate-600">
              Skinny Corp supports government and institutional needs through
              coordinated service divisions across technology, cybersecurity,
              facilities, healthcare support, logistics, warehousing, and
              emergency response.
            </p>

            <Link
              to="/capabilities"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#071A2D] px-7 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-[#2563EB]"
            >
              View Capabilities <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* COMPANY FEATURE */}
      <section className="px-5 py-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-white shadow-sm md:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-[#071A2D] p-10 text-white md:p-16">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#60A5FA]">
              Company Overview
            </p>

            <h2 className="mt-6 text-4xl font-black md:text-6xl">
              Structured to serve multiple federal needs under one corporate
              umbrella.
            </h2>

            <p className="mt-7 max-w-3xl text-lg leading-9 text-white/70">
              Skinny Corp is positioned as a federal services partner with
              division-based capabilities. This structure makes it easier for
              agencies, procurement teams, and prime contractors to identify the
              right service path quickly.
            </p>
          </div>

          <div className="bg-[#EAF1FF] p-10 md:p-16">
            <Building2 className="text-[#2563EB]" size={44} />

            <h3 className="mt-8 text-4xl font-black">
              Professional. Capable. Procurement-ready.
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              The brand should communicate reliability, scale, responsiveness,
              and confidence — the qualities buyers look for when evaluating a
              service provider.
            </p>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-white p-8 shadow-sm md:grid-cols-[0.8fr_1.2fr] md:p-14">
          <div>
            <Globe2 className="text-[#2563EB]" size={40} />

            <h2 className="mt-6 text-4xl font-black md:text-6xl">
              Built for buyers who need clarity fast.
            </h2>
          </div>

          <div className="space-y-5">
            {highlights.map((item) => (
              <div key={item} className="flex gap-4">
                <CheckCircle className="mt-1 shrink-0 text-[#2563EB]" />
                <p className="text-lg leading-8 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
              Operating Principles
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">
              What drives the company.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Icon className="text-[#2563EB]" size={38} />

                  <h3 className="mt-7 text-3xl font-black">{item.title}</h3>

                  <p className="mt-4 leading-8 text-slate-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
              Growth Direction
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              From service divisions to federal opportunities.
            </h2>
          </div>

          <div className="mt-14 space-y-6">
            {[
              [
                "01",
                "Organize Capabilities",
                "Clearly define the company’s divisions, competencies, and federal service categories.",
              ],
              [
                "02",
                "Build Buyer Confidence",
                "Present Skinny Corp as reliable, professional, and easy to evaluate for procurement teams.",
              ],
              [
                "03",
                "Create Inquiry Flow",
                "Guide agencies, partners, and prime contractors toward clear contact and contract conversations.",
              ],
            ].map(([number, title, text]) => (
              <div
                key={title}
                className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-8 md:grid-cols-[120px_1fr]"
              >
                <div className="text-5xl font-black text-[#2563EB]">
                  {number}
                </div>

                <div>
                  <h3 className="text-xl font-black uppercase tracking-widest">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto rounded-[2.5rem] bg-[#071A2D] p-12 text-center text-white md:p-16">
          <Users className="mx-auto text-[#60A5FA]" size={40} />

          <p className="mt-6 text-sm font-black uppercase tracking-[0.35em] text-[#60A5FA]">
            Procurement Ready
          </p>

          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black md:text-6xl">
            Explore Skinny Corp’s capabilities and service divisions.
          </h2>

          <Link
            to="/divisions"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-[#071A2D]"
          >
            View Divisions <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}