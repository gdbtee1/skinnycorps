import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Divisions", "/divisions"],
  ["Capabilities", "/capabilities"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-black text-white">
            SC
          </div>

          <div>
            <p className="text-lg font-black leading-none text-[#071A2D]">
              Skinny Corp
            </p>

            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Federal Services
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `text-sm font-bold uppercase tracking-wider transition ${
                  isActive
                    ? "text-[#2563EB]"
                    : "text-slate-700 hover:text-[#2563EB]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#071A2D] px-6 py-3 text-sm font-black uppercase tracking-widest text-white transition hover:bg-[#2563EB]"
          >
            Contract Inquiry
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-slate-200 p-2 lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-slate-200 bg-white">
          <div className="flex flex-col px-5 py-5">
            {links.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-4 text-sm font-bold uppercase tracking-wider ${
                    isActive
                      ? "bg-blue-50 text-[#2563EB]"
                      : "text-slate-700"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#071A2D] px-6 py-4 text-sm font-black uppercase tracking-widest text-white"
            >
              Contract Inquiry
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}