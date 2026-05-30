import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  HeartPulse,
  Network,
  ShieldCheck,
  Truck,
} from "lucide-react";

const divisions = [
  {
    icon: Network,
    name: "Aether Net Cyber Group",
    focus: "Technology & Cybersecurity",
    description:
      "Technology support, cybersecurity coordination, IT service support, and digital infrastructure assistance for mission-driven operations.",
    services: [
      "IT support",
      "Cybersecurity coordination",
      "Network support",
      "Systems assistance",
    ],
  },
  {
    icon: Building2,
    name: "The Elliott Group",
    focus: "Facilities & Operations",
    description:
      "Facilities support, maintenance coordination, operational readiness, and construction support services.",
    services: [
      "Facilities support",
      "Maintenance coordination",
      "Construction support",
      "Operational readiness",
    ],
  },
  {
    icon: HeartPulse,
    name: "Always n Forever Health Group",
    focus: "Healthcare Support & PPE",
    description:
      "Health-related support services, medical supplies, PPE sourcing, and emergency response coordination.",
    services: [
      "Medical supplies",
      "PPE sourcing",
      "Emergency response support",
      "Health service coordination",
    ],
  },
  {
    icon: Truck,
    name: "The 11 Group",
    focus: "Logistics & Transportation",
    description:
      "Logistics, warehousing, transportation coordination, delivery support, and supply chain assistance.",
    services: [
      "Warehousing",
      "Transportation coordination",
      "Delivery support",
      "Logistics assistance",
    ],
  },
];

export default function Divisions() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#071A2D] px-5 py-20 text-white md:py-28">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#60A5FA]">
            Service Divisions
          </p>

          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Four divisions. One federal services platform.
            </h1>

            <p className="text-lg leading-8 text-white/70">
              Skinny Corp is structured to help agencies and partners quickly
              understand which division aligns with their technology, facilities,
              healthcare, logistics, or operational support needs.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8">
          {divisions.map((division, index) => {
            const Icon = division.icon;

            return (
              <div
                key={division.name}
                className={`grid overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-sm md:grid-cols-[0.8fr_1.2fr] ${
                  index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="bg-[#EAF1FF] p-10 md:p-14">
                  <Icon className="text-[#2563EB]" size={44} />

                  <p className="mt-8 text-sm font-black uppercase tracking-[0.3em] text-[#2563EB]">
                    {division.focus}
                  </p>

                  <h2 className="mt-5 text-4xl font-black md:text-5xl">
                    {division.name}
                  </h2>

                  <p className="mt-6 text-lg leading-8 text-slate-600">
                    {division.description}
                  </p>
                </div>

                <div className="p-10 md:p-14">
                  <p className="text-sm font-black uppercase tracking-[0.3em] text-[#2563EB]">
                    Core Services
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {division.services.map((service) => (
                      <div
                        key={service}
                        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-5"
                      >
                        <CheckCircle
                          className="shrink-0 text-[#2563EB]"
                          size={20}
                        />
                        <p className="font-bold text-[#0F172A]">{service}</p>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#071A2D] px-7 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-[#2563EB]"
                  >
                    Discuss This Division <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-[#071A2D] p-10 text-white md:grid-cols-[0.8fr_1.2fr] md:p-14">
          <div>
            <ShieldCheck className="text-[#60A5FA]" size={42} />

            <h2 className="mt-6 text-4xl font-black md:text-6xl">
              Division-based structure creates procurement clarity.
            </h2>
          </div>

          <div className="space-y-5">
            {[
              "Government buyers can quickly identify the service lane that fits their requirement.",
              "Prime contractors can evaluate potential support across multiple operational categories.",
              "Skinny Corp can present a broader capability profile without confusing the buyer journey.",
            ].map((item) => (
              <div key={item} className="flex gap-4">
                <CheckCircle className="mt-1 shrink-0 text-[#60A5FA]" />
                <p className="text-lg leading-8 text-white/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}