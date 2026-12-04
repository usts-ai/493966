export const merchant = {
  name: "Boulangerie du Marché",
  owner: "Camille Renard",
  establishment: "Paris 11e — Rue de la Roquette",
  plan: "Abonnement mois 6",
  planPrice: "24,99 € HT",
  nextBilling: "12 janv. 2027",
  caisse: "Hiboutik",
  caisseStatus: "Connectée" as const,
  logo: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80",
};

export const heroImage =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80";

export const gallery = [
  {
    id: 1,
    title: "Paiement en caisse",
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80",
  },
  {
    id: 2,
    title: "Accueil client",
    src: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=900&q=80",
  },
  {
    id: 3,
    title: "Rayon commerce",
    src: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=900&q=80",
  },
  {
    id: 4,
    title: "Terminal de paiement",
    src: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=900&q=80",
  },
];

export const kpis = [
  {
    id: "clients",
    label: "Clients fidélisés",
    value: 1842,
    suffix: "",
    delta: "+12,4 %",
    positive: true,
    accent: "#00AEEF",
  },
  {
    id: "ventes",
    label: "Ventes identifiées",
    value: 3260,
    suffix: "",
    delta: "+8,1 %",
    positive: true,
    accent: "#002D62",
  },
  {
    id: "eligible",
    label: "Montant éligible",
    value: 48250,
    suffix: " €",
    delta: "+15,2 %",
    positive: true,
    accent: "#40E0D0",
  },
  {
    id: "cashback",
    label: "Cashback généré",
    value: 2171,
    suffix: " €",
    delta: "+9,6 %",
    positive: true,
    accent: "#2E7D32",
  },
  {
    id: "utilise",
    label: "Cashback utilisé",
    value: 1348,
    suffix: " €",
    delta: "+4,3 %",
    positive: true,
    accent: "#FF6600",
  },
  {
    id: "expire",
    label: "Cashback expiré",
    value: 186,
    suffix: " €",
    delta: "−2,1 %",
    positive: false,
    accent: "#8B0000",
  },
];

export const cashbackSeries = [
  { mois: "Juil", genere: 1480, utilise: 920, expire: 110 },
  { mois: "Août", genere: 1620, utilise: 1010, expire: 95 },
  { mois: "Sept", genere: 1750, utilise: 1120, expire: 130 },
  { mois: "Oct", genere: 1890, utilise: 1240, expire: 140 },
  { mois: "Nov", genere: 2010, utilise: 1290, expire: 160 },
  { mois: "Déc", genere: 2171, utilise: 1348, expire: 186 },
];

export const clientsSeries = [
  { jour: "Lun", nouveaux: 42, actifs: 310 },
  { jour: "Mar", nouveaux: 38, actifs: 295 },
  { jour: "Mer", nouveaux: 55, actifs: 340 },
  { jour: "Jeu", nouveaux: 48, actifs: 328 },
  { jour: "Ven", nouveaux: 71, actifs: 402 },
  { jour: "Sam", nouveaux: 89, actifs: 455 },
  { jour: "Dim", nouveaux: 33, actifs: 210 },
];

export const repartition = [
  { name: "Généré", value: 2171, color: "#2E7D32" },
  { name: "Utilisé", value: 1348, color: "#00AEEF" },
  { name: "En cagnotte", value: 637, color: "#40E0D0" },
  { name: "Expiré", value: 186, color: "#8B0000" },
];

export const transactions = [
  {
    id: "TX-98421",
    client: "Léa M.",
    type: "Gain",
    montant: 4.52,
    ticket: "Hiboutik #thr-8821",
    date: "04 déc. · 14:22",
    statut: "Confirmée",
  },
  {
    id: "TX-98418",
    client: "Hugo B.",
    type: "Utilisation",
    montant: -12.0,
    ticket: "Hiboutik #thr-8817",
    date: "04 déc. · 13:48",
    statut: "Confirmée",
  },
  {
    id: "TX-98412",
    client: "Nora S.",
    type: "Gain",
    montant: 2.18,
    ticket: "Hiboutik #thr-8809",
    date: "04 déc. · 12:05",
    statut: "Confirmée",
  },
  {
    id: "TX-98405",
    client: "Amine K.",
    type: "Correction",
    montant: -1.35,
    ticket: "Remboursement partiel",
    date: "04 déc. · 11:30",
    statut: "Traçable",
  },
  {
    id: "TX-98391",
    client: "Inès P.",
    type: "Expiration",
    montant: -3.4,
    ticket: "Validité 180 j",
    date: "03 déc. · 23:59",
    statut: "Expirée",
  },
  {
    id: "TX-98384",
    client: "Julien T.",
    type: "Gain",
    montant: 6.75,
    ticket: "Hiboutik #thr-8788",
    date: "03 déc. · 18:12",
    statut: "Confirmée",
  },
];

export const rules = [
  { label: "Enveloppe cashback", value: "4,5 % du payé" },
  { label: "Commission CARLYPASS", value: "0,5 % HT" },
  { label: "Seuil d'utilisation", value: "1 € minimum" },
  { label: "Plafond d'utilisation", value: "50 % du ticket" },
  { label: "Validité des gains", value: "180 jours" },
];

export const billing = [
  { label: "Abonnement courant", value: "24,99 € HT / mois" },
  { label: "Commissions du mois", value: "86,40 € HT" },
  { label: "Prélèvement SEPA", value: "Programmé · 12 janv." },
  { label: "Dernière facture", value: "FAC-2026-11-044" },
];

export const alerts = [
  {
    id: 1,
    tone: "ok" as const,
    title: "Connecteur Hiboutik opérationnel",
    detail: "Dernière sync il y a 2 min",
  },
  {
    id: 2,
    tone: "warn" as const,
    title: "3 réservations abandonnées",
    detail: "Expiration automatique sous 15 min",
  },
  {
    id: 3,
    tone: "info" as const,
    title: "Mandat SEPA actif",
    detail: "Aucun impayé sur les 6 derniers mois",
  },
];

export const navLinks = [
  { id: "vue", label: "Vue d'ensemble" },
  { id: "stats", label: "Statistiques" },
  { id: "transactions", label: "Transactions" },
  { id: "programme", label: "Programme" },
  { id: "facturation", label: "Facturation" },
];
