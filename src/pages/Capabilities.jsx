import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CheckCircle,
  ClipboardCheck,
  FileText,
  Layers,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

const competencies = [
  "IT support and technology services",
  "Cybersecurity coordination",
  "Facilities support and maintenance",
  "Construction and operational support",
  "Medical supplies and PPE sourcing",
  "Emergency response support",
  "Logistics and warehousing",
  "Transportation coordination",
];

const differentiators = [
  {
    icon: Layers,
    title: "Multi-Division Capability",
    text: "Skinny Corp organizes services into focused divisions so buyers can quickly identify the right support area.",
  },
  {
    icon: ClipboardCheck,
    title: "Procurement-Friendly Structure",
    text: "Capabilities are presented clearly for agencies, procurement officers, and prime contractors evaluating fit.",
  },
  {
    icon: PackageCheck,
    title: "Operational Readiness",
    text: "Services are built around practical support needs across technology, facilities, health, logistics, and response.",
  },
];

export default function Capabilities() {
  return (
    <main>
      <section className="relative overflow-hidden px-5 py-20 md:py-28">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
            Capabilities
          </p>

          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Federal service capabilities organized for clear evaluation.
            </h1>

            <p className="text-lg leading-8 text-slate-600">
              This capability-focused page helps government buyers, procurement
              teams, and prime contractors quickly understand where Skinny Corp
              can provide mission support.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-white shadow-sm md:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-[#071A2D] p-10 text-white md:p-16">
            <FileText className="text-[#60A5FA]" size={44} />

            <p className="mt-8 text-sm font-black uppercase tracking-[0.35em] text-[#60A5FA]">
              Capability Snapshot
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">
              Built for contract conversations.
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/70">
              Skinny Corp presents a broad federal services profile across
              technology, facilities, healthcare support, logistics, and
              emergency response.
            </p>
          </div>

          <div className="bg-[#EAF1FF] p-10 md:p-16">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
              Core Competencies
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {competencies.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-white p-5"
                >
                  <CheckCircle className="shrink-0 text-[#2563EB]" size={20} />
                  <p className="font-bold text-[#0F172A]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
                Differentiators
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-6xl">
                Why buyers can evaluate Skinny Corp quickly.
              </h2>
            </div>

            <p className="text-lg leading-8 text-slate-600">
              Procurement teams often need quick clarity. This page organizes
              the company’s service value in a way that supports faster
              qualification, outreach, and capability review.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {differentiators.map((item) => {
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

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-[#071A2D] p-10 text-white md:grid-cols-[0.8fr_1.2fr] md:p-14">
          <div>
            <Award className="text-[#60A5FA]" size={42} />

            <h2 className="mt-6 text-4xl font-black md:text-6xl">
              Capability statement ready positioning.
            </h2>
          </div>

          <div className="space-y-5">
            {[
              "Clear division-based service lanes.",
              "Government and institutional buyer-focused language.",
              "A direct path from capability review to contract inquiry.",
              "Scalable positioning for prime contractor and agency outreach.",
            ].map((item) => (
              <div key={item} className="flex gap-4">
                <ShieldCheck className="mt-1 shrink-0 text-[#60A5FA]" />
                <p className="text-lg leading-8 text-white/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] bg-[#EAF1FF] p-8 md:p-12">
            <ClipboardCheck className="text-[#2563EB]" size={38} />

            <h2 className="mt-6 text-4xl font-black">
              Need a capability conversation?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Contact Skinny Corp to discuss service fit, contract needs,
              division capabilities, or partnership opportunities.
            </p>
          </div>

          <div className="rounded-[2.5rem] bg-[#2563EB] p-8 text-white md:p-12">
            <h2 className="text-4xl font-black">Start an inquiry.</h2>

            <p className="mt-5 leading-8 text-white/85">
              Share your requirement, timeline, service category, or agency
              need so Skinny Corp can respond with the right direction.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#071A2D] px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-[#071A2D]"
            >
              Contact Skinny Corp <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}