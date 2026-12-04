import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import { CashbackChart, ClientsChart, RepartitionChart } from "../components/Charts";
import {
  alerts,
  billing,
  gallery,
  heroImage,
  kpis,
  merchant,
  rules,
  transactions,
} from "../data/mock";

const periods = ["7 jours", "30 jours", "90 jours", "Année"] as const;

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("vue");
  const [period, setPeriod] = useState<(typeof periods)[number]>("30 jours");
  const [selectedTx, setSelectedTx] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 420], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 320], [1, 0.35]);
  const heroScale = useTransform(scrollY, [0, 420], [1, 1.08]);

  useEffect(() => {
    const ids = ["vue", "stats", "transactions", "programme", "facturation"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGalleryIndex((i) => (i + 1) % gallery.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);

  const navigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  };

  const filteredTx = useMemo(() => {
    if (period === "7 jours") return transactions.slice(0, 4);
    if (period === "Année") return transactions;
    return transactions;
  }, [period]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F7FB] font-[Outfit] text-[#333333]">
      <Header activeSection={activeSection} onNavigate={navigate} />

      <section id="vue" className="relative isolate min-h-[88vh] overflow-hidden pt-20">
        <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="absolute inset-0">
          <img src={heroImage} alt="Commerce de proximité" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#002D62]/92 via-[#002D62]/75 to-[#00AEEF]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(64,224,208,0.28),transparent_42%)]" />
        </motion.div>

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 pb-16 pt-10 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:pb-20 lg:pt-16">
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#40E0D0] backdrop-blur"
            >
              Fidélisation cashback · Temps réel
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-2xl font-[Syne] text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Votre caisse fidélise.
              <span className="block bg-gradient-to-r from-[#40E0D0] via-white to-[#00AEEF] bg-clip-text text-transparent">
                Votre cagnotte convertit.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              Bienvenue {merchant.owner}. Suivez les clients fidélisés, le cashback généré et les
              connexions caisse de {merchant.name} — sans qu'aucun fonds ne transite par la plateforme.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={() => navigate("stats")}
                className="rounded-2xl bg-gradient-to-r from-[#00AEEF] to-[#40E0D0] px-5 py-3 text-sm font-bold text-[#002D62] shadow-lg shadow-cyan-500/30 transition hover:brightness-105"
              >
                Explorer les statistiques
              </button>
              <button
                type="button"
                onClick={() => navigate("transactions")}
                className="rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Voir les transactions
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="w-full max-w-md rounded-[28px] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-white/60">Établissement</p>
                <p className="mt-1 font-[Syne] text-lg font-bold text-white">{merchant.establishment}</p>
              </div>
              <span className="rounded-full bg-[#2E7D32]/25 px-3 py-1 text-xs font-bold text-[#98FF98]">
                {merchant.caisseStatus}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Logiciel caisse", value: merchant.caisse },
                { label: "Offre", value: merchant.plan },
                { label: "Prochain SEPA", value: merchant.nextBilling },
                { label: "Tarif", value: merchant.planPrice },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-[#002D62]/35 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {alerts.map((alert, i) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.1 }}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5"
                >
                  <span
                    className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                      alert.tone === "ok"
                        ? "bg-[#40E0D0]"
                        : alert.tone === "warn"
                          ? "bg-[#FF6600]"
                          : "bg-[#00AEEF]"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{alert.title}</p>
                    <p className="text-xs text-white/60">{alert.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:-mt-12 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[#002D62]/70">Indicateurs dynamiques</p>
          <div className="flex flex-wrap gap-2">
            {periods.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  period === p
                    ? "bg-[#002D62] text-white shadow-md"
                    : "bg-white text-[#002D62]/70 hover:bg-[#002D62]/08"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {kpis.map((kpi, i) => (
            <StatCard key={kpi.id} {...kpi} delay={i * 0.06} />
          ))}
        </div>
      </section>

      <section id="stats" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00AEEF]">Statistiques</p>
            <h2 className="mt-2 font-[Syne] text-3xl font-extrabold text-[#002D62] sm:text-4xl">
              Performance cashback
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#333333]/70">
              Visualisez les montants générés, utilisés et expirés, ainsi que l'activité clients de
              la semaine.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white bg-white/90 p-5 shadow-[0_20px_50px_rgba(0,45,98,0.07)] backdrop-blur lg:col-span-3"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-[Syne] text-lg font-bold text-[#002D62]">Évolution mensuelle</h3>
              <span className="text-xs font-semibold text-[#2E7D32]">+9,6 % cashback</span>
            </div>
            <CashbackChart />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-[28px] border border-white bg-white/90 p-5 shadow-[0_20px_50px_rgba(0,45,98,0.07)] backdrop-blur lg:col-span-2"
          >
            <h3 className="mb-2 font-[Syne] text-lg font-bold text-[#002D62]">Répartition</h3>
            <RepartitionChart />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white bg-white/90 p-5 shadow-[0_20px_50px_rgba(0,45,98,0.07)] backdrop-blur lg:col-span-3"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-[Syne] text-lg font-bold text-[#002D62]">Clients de la semaine</h3>
              <span className="text-xs font-semibold text-[#00AEEF]">Pic samedi</span>
            </div>
            <ClientsChart />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            className="relative overflow-hidden rounded-[28px] border border-white bg-[#002D62] p-0 shadow-[0_20px_50px_rgba(0,45,98,0.15)] lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={gallery[galleryIndex].id}
                src={gallery[galleryIndex].src}
                alt={gallery[galleryIndex].title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="relative flex h-full min-h-[280px] flex-col justify-end bg-gradient-to-t from-[#002D62] via-[#002D62]/55 to-transparent p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#40E0D0]">Ambiance magasin</p>
              <p className="mt-1 font-[Syne] text-xl font-bold text-white">
                {gallery[galleryIndex].title}
              </p>
              <div className="mt-4 flex gap-2">
                {gallery.map((g, i) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGalleryIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === galleryIndex ? "w-8 bg-[#40E0D0]" : "w-3 bg-white/40"
                    }`}
                    aria-label={g.title}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="transactions" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00AEEF]">Live ledger</p>
          <h2 className="mt-2 font-[Syne] text-3xl font-extrabold text-[#002D62] sm:text-4xl">
            Historique des mouvements
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#333333]/70">
            Gains, utilisations, expirations et corrections traçables — issues uniquement des tickets
            de caisse.
          </p>
        </motion.div>

        <div className="overflow-hidden rounded-[28px] border border-white bg-white/90 shadow-[0_20px_50px_rgba(0,45,98,0.07)] backdrop-blur">
          <div className="hidden grid-cols-12 gap-2 border-b border-[#002D62]/08 bg-[#F7FAFD] px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-[#002D62]/55 md:grid">
            <span className="col-span-2">Réf.</span>
            <span className="col-span-2">Client</span>
            <span className="col-span-2">Type</span>
            <span className="col-span-2">Montant</span>
            <span className="col-span-2">Ticket</span>
            <span className="col-span-2">Statut</span>
          </div>
          <div className="divide-y divide-[#002D62]/06">
            <AnimatePresence mode="popLayout">
              {filteredTx.map((tx, i) => {
                const open = selectedTx === tx.id;
                return (
                  <motion.button
                    key={tx.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => setSelectedTx(open ? null : tx.id)}
                    className={`block w-full px-4 py-4 text-left transition hover:bg-[#00AEEF]/05 sm:px-5 ${
                      open ? "bg-[#00AEEF]/08" : ""
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:items-center md:gap-2">
                      <div className="md:col-span-2">
                        <p className="font-mono text-xs font-semibold text-[#002D62]">{tx.id}</p>
                        <p className="text-[11px] text-[#333333]/55 md:hidden">{tx.date}</p>
                      </div>
                      <p className="text-sm font-semibold text-[#333333] md:col-span-2">{tx.client}</p>
                      <div className="md:col-span-2">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            tx.type === "Gain"
                              ? "bg-[#2E7D32]/12 text-[#2E7D32]"
                              : tx.type === "Utilisation"
                                ? "bg-[#00AEEF]/15 text-[#0077A8]"
                                : tx.type === "Expiration"
                                  ? "bg-[#8B0000]/10 text-[#8B0000]"
                                  : "bg-[#FF6600]/15 text-[#C44E00]"
                          }`}
                        >
                          {tx.type}
                        </span>
                      </div>
                      <p
                        className={`font-[Syne] text-sm font-bold md:col-span-2 ${
                          tx.montant >= 0 ? "text-[#2E7D32]" : "text-[#8B0000]"
                        }`}
                      >
                        {tx.montant > 0 ? "+" : ""}
                        {tx.montant.toLocaleString("fr-FR", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{" "}
                        €
                      </p>
                      <p className="truncate text-xs text-[#333333]/65 md:col-span-2">{tx.ticket}</p>
                      <div className="flex items-center justify-between gap-2 md:col-span-2">
                        <span className="rounded-full bg-[#002D62]/06 px-2.5 py-1 text-[11px] font-semibold text-[#002D62]">
                          {tx.statut}
                        </span>
                        <span className="hidden text-[11px] text-[#333333]/5 md:inline">{tx.date}</span>
                      </div>
                    </div>
                    <AnimatePresence>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 rounded-2xl bg-[#002D62]/04 p-3 text-xs leading-relaxed text-[#333333]/75">
                            Mouvement rattaché à la cagnotte {merchant.name}. Aucune donnée sensible
                            en clair — identification via jeton opaque. Réconciliation automatique
                            avec le connecteur {merchant.caisse}.
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section
        id="programme"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white bg-white/90 p-6 shadow-[0_20px_50px_rgba(0,45,98,0.07)]"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00AEEF]">Programme</p>
            <h2 className="mt-2 font-[Syne] text-3xl font-extrabold text-[#002D62]">
              Moteur de règles
            </h2>
            <p className="mt-2 text-sm text-[#333333]/70">
              Enveloppe de 5 % du montant réellement payé — 4,5 % client, 0,5 % HT commission.
            </p>
            <ul className="mt-6 space-y-3">
              {rules.map((rule, i) => (
                <motion.li
                  key={rule.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#002D62]/06 bg-[#F7FAFD] px-4 py-3"
                >
                  <span className="text-sm font-medium text-[#333333]">{rule.label}</span>
                  <span className="shrink-0 rounded-full bg-[#002D62] px-3 py-1 text-xs font-bold text-white">
                    {rule.value}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#002D62] via-[#003d7a] to-[#0077A8] p-6 text-white shadow-[0_20px_50px_rgba(0,45,98,0.2)]"
          >
            <div className="pointer-events-none absolute -right-10 top-10 h-40 w-40 rounded-full bg-[#40E0D0]/25 blur-3xl" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#40E0D0]">En caisse</p>
            <h3 className="mt-2 font-[Syne] text-3xl font-extrabold">Module fidélisation</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Scan QR ou saisie d'identifiant, récupération automatique du panier éligible,
              réservation du cashback, application de la remise, confirmation de vente.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "QR code personnel opaque",
                "Idempotence anti-doublons",
                "Annulations & remboursements",
                "Connecteur Hiboutik actif",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold backdrop-blur"
                >
                  {item}
                </motion.div>
              ))}
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/60">Cagnotte client simulée</p>
                  <p className="font-[Syne] text-2xl font-extrabold text-[#40E0D0]">18,40 €</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/60">Utilisable (plafond 50 %)</p>
                  <p className="font-[Syne] text-xl font-bold">9,20 €</p>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00AEEF]"
                  initial={{ width: 0 }}
                  whileInView={{ width: "50%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="facturation"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-8 pt-8 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[32px] border border-white bg-white/90 shadow-[0_20px_50px_rgba(0,45,98,0.08)]"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00AEEF]">
                Facturation
              </p>
              <h2 className="mt-2 font-[Syne] text-3xl font-extrabold text-[#002D62]">
                Abonnement & SEPA
              </h2>
              <p className="mt-2 text-sm text-[#333333]/70">
                Mois 1 offert, puis tarification dégressive jusqu'à 14,99 € HT — commissions dès la
                première vente éligible.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {billing.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-[#002D62]/08 bg-[#F7FAFD] p-4"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-[#333333]/55">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm font-bold text-[#002D62]">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[260px] overflow-hidden">
              <img
                src={gallery[1].src}
                alt="Expérience client en magasin"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] via-[#002D62]/55 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
                <p className="font-[Syne] text-2xl font-extrabold text-white">
                  Dégressif jusqu'à 14,99 € HT
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Mois 2–4 : 29,99 € · Mois 5–7 : 24,99 € · Dès le mois 8 : 14,99 € HT
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Mois 1 gratuit", "SEPA suivi", "Factures PDF"].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
