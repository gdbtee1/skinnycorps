import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, ShieldCheck } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Divisions", "/divisions"],
  ["Capabilities", "/capabilities"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#071A2D] px-5 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-black">
              SC
            </div>

            <div>
              <h2 className="text-xl font-black">Skinny Corp</h2>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Federal Services
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-md leading-7 text-white/65">
            Federal contracting solutions across technology, cybersecurity,
            facilities, healthcare support, logistics, warehousing, and
            emergency response.
          </p>

          <div className="mt-6 flex items-center gap-3 text-sm text-white/60">
            <ShieldCheck className="text-[#60A5FA]" size={18} />
            Built for government buyers, agencies, and procurement teams.
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#60A5FA]">
            Explore
          </h3>

          <div className="mt-5 grid gap-3">
            {links.map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className="text-sm font-semibold text-white/65 transition hover:text-white"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#60A5FA]">
            Contract Inquiries
          </h3>

          <div className="mt-5 space-y-4 text-sm text-white/65">
            <p className="flex gap-3">
              <Mail className="mt-0.5 shrink-0 text-[#60A5FA]" size={18} />
              procurement@skinnycorpservices.com
            </p>

            <p className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-[#60A5FA]" size={18} />
              Delaware County, PA
            </p>
          </div>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-[#071A2D]"
          >
            Start Inquiry <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Skinny Corp. All rights reserved.</p>
        <p>Federal services. Mission support. Procurement-ready solutions.</p>
      </div>
    </footer>
  );
}