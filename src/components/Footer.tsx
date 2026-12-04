import { motion } from "framer-motion";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "X", href: "https://x.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
];

const legal = [
  { label: "Mentions légales", href: "#mentions-legales" },
  { label: "Politique de confidentialité", href: "#confidentialite" },
  { label: "CGU", href: "#cgu" },
  { label: "RGPD", href: "#rgpd" },
];

const columns = [
  {
    title: "Produit",
    links: [
      { label: "Espace client", href: "#vue" },
      { label: "Portail commerçant", href: "#stats" },
      { label: "Module caisse", href: "#programme" },
      { label: "CARLYPASS CONNECT", href: "#facturation" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Centre d'aide", href: "#programme" },
      { label: "Statut des connecteurs", href: "#vue" },
      { label: "Tarifs", href: "#facturation" },
      { label: "Documentation", href: "#programme" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { label: "À propos", href: "#vue" },
      { label: "Contact", href: "#facturation" },
      { label: "Partenaires caisse", href: "#programme" },
      { label: "Sécurité", href: "#transactions" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-[#001a3a] text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#00AEEF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#2E7D32]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00AEEF] to-[#40E0D0] font-[Syne] text-sm font-extrabold">
                CP
              </span>
              <div>
                <p className="font-[Syne] text-xl font-extrabold">CARLYPASS</p>
                <p className="text-sm text-white/60">Cashback de proximité, sans fonds transitant</p>
              </div>
            </motion.div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Chaque client dispose d'une cagnotte indépendante par commerçant. Cumulez, utilisez,
              fidélisez — directement en caisse, avec une commission claire de 0,5 % HT.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 transition hover:border-[#40E0D0] hover:bg-[#40E0D0]/15 hover:text-white"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {columns.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <p className="mb-4 font-[Syne] text-sm font-bold uppercase tracking-[0.16em] text-[#40E0D0]">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#00AEEF] transition-all duration-300 group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} CARLYPASS — Tous droits réservés
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs text-white/55 transition hover:text-[#40E0D0]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
