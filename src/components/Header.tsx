import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { merchant, navLinks } from "../data/mock";

type HeaderProps = {
  activeSection: string;
  onNavigate: (id: string) => void;
};

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuHover, setMenuHover] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#002D62]/95 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,45,98,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <motion.button
          type="button"
          onClick={() => onNavigate("vue")}
          className="group flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#00AEEF] to-[#40E0D0] shadow-lg shadow-cyan-500/30">
            <span className="font-[Syne] text-sm font-extrabold text-white">CP</span>
            <span className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-500 group-hover:translate-y-0" />
          </span>
          <span className="text-left">
            <span className="block font-[Syne] text-lg font-extrabold tracking-tight text-white sm:text-xl">
              CARLYPASS
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-white/70 sm:block">
              Portail commerçant
            </span>
          </span>
        </motion.button>

        <nav
          className="relative hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 backdrop-blur-md lg:flex"
          onMouseEnter={() => setMenuHover(true)}
          onMouseLeave={() => setMenuHover(false)}
        >
          {navLinks.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/15"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
          <AnimatePresence>
            {menuHover && (
              <motion.span
                initial={{ opacity: 0, scaleX: 0.6 }}
                animate={{ opacity: 1, scaleX: 1 }}
                exit={{ opacity: 0, scaleX: 0.6 }}
                className="pointer-events-none absolute -bottom-px left-6 right-6 h-px origin-center bg-gradient-to-r from-transparent via-[#40E0D0] to-transparent"
              />
            )}
          </AnimatePresence>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#40E0D0] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2E7D32]" />
            </span>
            <span className="text-xs font-medium text-white/90">{merchant.caisse}</span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <img
              src={merchant.logo}
              alt={merchant.name}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-[#40E0D0]/60"
            />
            <div className="hidden text-left xl:block">
              <p className="text-sm font-semibold text-white">{merchant.owner}</p>
              <p className="text-[11px] text-white/60">{merchant.name}</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Ouvrir le menu</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span className={`h-0.5 rounded-full bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 rounded-full bg-white transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 rounded-full bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#002D62]/98 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id);
                    setOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    activeSection === link.id
                      ? "bg-white/15 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
