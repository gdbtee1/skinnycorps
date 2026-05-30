import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";

const inquiryTypes = [
  "Federal Service Inquiry",
  "Capabilities Question",
  "Prime Contractor Partnership",
  "Technology / Cyber Support",
  "Facilities / Logistics Support",
  "Healthcare / PPE Support",
  "General Message",
];

const contactCards = [
  {
    icon: Mail,
    title: "Email",
    text: "procurement@skinnycorpservices.com",
  },
  {
    icon: MapPin,
    title: "Location",
    text: "Delaware County, PA",
  },
  {
    icon: Building2,
    title: "Service Focus",
    text: "Federal services and government contracting support",
  },
];

export default function Contact() {
  return (
    <main>
      <section className="relative overflow-hidden px-5 py-20 md:py-28">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.95fr_1.05fr] md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
              Contact
            </p>

            <h1 className="mt-5 text-5xl font-black leading-tight md:text-7xl">
              Start a federal service conversation.
            </h1>
          </div>

          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl md:p-10">
            <p className="text-lg leading-8 text-slate-600">
              Contact Skinny Corp for capability questions, procurement
              conversations, prime contractor partnerships, division-specific
              support, or federal service inquiries.
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm font-black uppercase tracking-widest text-[#2563EB]">
              Serious inquiries welcome <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-5">
            {contactCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Icon className="text-[#2563EB]" size={32} />

                  <h3 className="mt-5 text-2xl font-black">{card.title}</h3>

                  <p className="mt-2 text-slate-600">{card.text}</p>
                </div>
              );
            })}

            <div className="rounded-[2rem] bg-[#071A2D] p-7 text-white">
              <ShieldCheck className="text-[#60A5FA]" size={32} />

              <h3 className="mt-5 text-2xl font-black">
                Procurement Note
              </h3>

              <p className="mt-3 leading-7 text-white/70">
                Include your service category, timeline, project scope,
                contracting need, or agency requirement so Skinny Corp can route
                your inquiry properly.
              </p>
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-2xl md:p-12">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#2563EB]">
              Send A Message
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#0F172A]">
              Contract Inquiry Form
            </h2>

            <form className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-bold text-slate-600">
                    Name
                  </span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="rounded-2xl border border-slate-200 bg-[#F4F7FB] px-5 py-4 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-bold text-slate-600">
                    Email
                  </span>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="rounded-2xl border border-slate-200 bg-[#F4F7FB] px-5 py-4 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white"
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-bold text-slate-600">
                    Organization
                  </span>
                  <input
                    type="text"
                    placeholder="Agency, company, or organization"
                    className="rounded-2xl border border-slate-200 bg-[#F4F7FB] px-5 py-4 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-bold text-slate-600">
                    Phone
                  </span>
                  <input
                    type="tel"
                    placeholder="Phone number"
                    className="rounded-2xl border border-slate-200 bg-[#F4F7FB] px-5 py-4 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white"
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-600">
                  Inquiry Type
                </span>

                <select className="rounded-2xl border border-slate-200 bg-[#F4F7FB] px-5 py-4 text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white">
                  {inquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-600">
                  Message
                </span>

                <textarea
                  rows="6"
                  placeholder="Tell us about your requirement, timeline, service need, or partnership opportunity..."
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FB] px-5 py-4 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white"
                />
              </label>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg shadow-blue-500/20 transition hover:bg-[#071A2D]"
              >
                Send Inquiry <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#071A2D] text-white md:grid-cols-2">
          <div className="p-10 md:p-16">
            <PhoneCall className="text-[#60A5FA]" size={42} />

            <h2 className="mt-8 text-4xl font-black md:text-6xl">
              Built for agencies, partners, and procurement conversations.
            </h2>
          </div>

          <div className="bg-[#0B2F4A] p-10 md:p-16">
            <MessageSquare className="text-[#60A5FA]" size={42} />

            <p className="mt-8 text-lg leading-8 text-white/75">
              This contact page is designed to convert serious visitors into
              qualified inquiries by asking for organization, service category,
              timeline, and project details.
            </p>

            <p className="mt-8 text-sm font-black uppercase tracking-[0.3em] text-[#60A5FA]">
              Skinny Corp Federal Services
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}