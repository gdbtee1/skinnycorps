import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Server,
  Building2,
  Truck,
  HeartPulse,
  CheckCircle,
  FileText,
  PhoneCall,
  Users,
} from "lucide-react";

const trustItems = [
  "Federal Services",
  "Multi-Division Support",
  "Mission-Ready Solutions",
  "Procurement Focused",
];

const services = [
  {
    icon: Server,
    title: "Technology & Cyber Support",
    text: "IT support, cybersecurity coordination, systems support, and technology solutions for mission-driven operations.",
  },
  {
    icon: Building2,
    title: "Facilities & Operations",
    text: "Facilities support, maintenance coordination, construction support, and operational readiness services.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & PPE Support",
    text: "Medical supplies, PPE sourcing, emergency response support, and health-related service coordination.",
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    text: "Warehousing, transportation coordination, delivery support, and logistics services for agencies and partners.",
  },
];

const process = [
  {
    step: "01",
    title: "Identify The Need",
    text: "We review the agency, buyer, or partner requirement to understand scope, urgency, and mission objectives.",
  },
  {
    step: "02",
    title: "Match The Division",
    text: "The right Skinny Corp division is aligned to the project based on technical, operational, or logistics needs.",
  },
  {
    step: "03",
    title: "Deliver Support",
    text: "We provide reliable execution, communication, and service coordination built around government expectations.",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#071A2D] px-5 py-20 text-white md:py-28">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 text-sm font-black uppercase tracking-[0.35em] text-[#60A5FA]">
              Skinny Corp Federal Services
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Mission-ready support for government and federal service needs.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Skinny Corp provides multi-division federal contracting solutions
              across technology, cybersecurity, facilities, healthcare support,
              logistics, warehousing, and emergency response services.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-[#071A2D]"
              >
                Start Contract Inquiry <ArrowRight size={18} />
              </Link>

              <Link
                to="/capabilities"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:border-[#60A5FA] hover:text-[#60A5FA]"
              >
                View Capabilities
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur md:p-8">
            <div className="rounded-[1.5rem] bg-white p-8 text-[#0F172A]">
              <p className="text-sm font-black uppercase tracking-[0.3em] text-[#2563EB]">
                Core Service Areas
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  "Technology & Cybersecurity",
                  "Facilities & Maintenance",
                  "Healthcare Supplies & PPE",
                  "Logistics & Transportation",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-[#F4F7FB] p-4"
                  >
                    <CheckCircle className="text-[#2563EB]" size={20} />
                    <p className="font-bold">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/divisions"
                className="mt-8 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#2563EB]"
              >
                Explore Divisions <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="px-5">
        <div className="mx-auto grid max-w-7xl gap-3 border-b border-slate-200 py-6 sm:grid-cols-2 md:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-slate-700"
            >
              <ShieldCheck size={18} className="text-[#2563EB]" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
                What We Do
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-6xl">
                Federal service solutions built for operational needs.
              </h2>
            </div>

            <p className="text-lg leading-8 text-slate-600">
              The homepage is structured to quickly show government buyers what
              Skinny Corp does, why the company is credible, and how to begin a
              procurement or contract conversation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Icon className="text-[#2563EB]" size={36} />

                  <h3 className="mt-7 text-2xl font-black">{service.title}</h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {service.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-white shadow-sm md:grid-cols-2">
          <div className="bg-[#EAF1FF] p-10 md:p-16">
            <FileText className="text-[#2563EB]" size={42} />

            <h2 className="mt-8 text-4xl font-black md:text-6xl">
              Built for procurement clarity.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Government buyers need clear capabilities, reliable service
              categories, and a simple way to start a conversation. This website
              is designed to make Skinny Corp easy to evaluate.
            </p>

            <Link
              to="/capabilities"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#071A2D] px-7 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-[#2563EB]"
            >
              View Capabilities <ArrowRight size={18} />
            </Link>
          </div>

          <div className="bg-[#071A2D] p-10 text-white md:p-16">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#60A5FA]">
              Why Agencies Choose Us
            </p>

            <div className="mt-8 space-y-6">
              {[
                "Multi-division structure supports a wider range of federal needs.",
                "Clear service categories help procurement teams understand fit quickly.",
                "Professional presentation builds trust with agencies and prime contractors.",
              ].map((item, index) => (
                <div key={item} className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xl font-black">
                    {index + 1}
                  </div>
                  <p className="pt-2 text-lg leading-8 text-white/75">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
                Process
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-6xl">
                A clear path from need to support.
              </h2>
            </div>

            <p className="text-lg leading-8 text-slate-600">
              Skinny Corp’s website should make the buying journey simple:
              understand capabilities, identify the right service area, and
              submit a contract inquiry.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {process.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-slate-200 bg-white p-8"
              >
                <p className="text-6xl font-black text-[#2563EB]">
                  {item.step}
                </p>
                <h3 className="mt-8 text-xl font-black uppercase tracking-widest">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2.5rem] bg-[#2563EB] p-10 text-white md:flex-row md:items-center md:p-14">
          <div>
            <PhoneCall size={34} />
            <h2 className="mt-5 text-4xl font-black">
              Have a federal service need?
            </h2>
            <p className="mt-3 max-w-2xl text-white/85">
              Contact Skinny Corp for capability questions, contract inquiries,
              partnership opportunities, or procurement conversations.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 rounded-full bg-[#071A2D] px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-[#071A2D]"
          >
            Start Inquiry
          </Link>
        </div>
      </section>
    </main>
  );
}