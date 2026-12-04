import { motion } from "framer-motion";
import { useCountUp } from "../hooks/useCountUp";

type StatCardProps = {
  label: string;
  value: number;
  suffix: string;
  delta: string;
  positive: boolean;
  accent: string;
  delay?: number;
  active?: boolean;
};

export default function StatCard({
  label,
  value,
  suffix,
  delta,
  positive,
  accent,
  delay = 0,
  active = true,
}: StatCardProps) {
  const counted = useCountUp(value, 1300, active);
  const formatted =
    value >= 1000
      ? counted.toLocaleString("fr-FR")
      : counted.toLocaleString("fr-FR");

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay, type: "spring", stiffness: 120, damping: 18 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-5 shadow-[0_20px_50px_rgba(0,45,98,0.08)] backdrop-blur-xl"
    >
      <div
        className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-20 blur-2xl transition duration-500 group-hover:opacity-40"
        style={{ background: accent }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#333333]/55">
            {label}
          </p>
          <p className="mt-3 font-[Syne] text-3xl font-extrabold tracking-tight text-[#002D62] sm:text-[2rem]">
            {formatted}
            <span className="text-lg font-bold text-[#333333]/70">{suffix}</span>
          </p>
        </div>
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-bold"
          style={{
            color: positive ? "#2E7D32" : "#8B0000",
            background: positive ? "rgba(46,125,50,0.12)" : "rgba(139,0,0,0.1)",
          }}
        >
          {delta}
        </span>
      </div>
      <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-[#002D62]/08">
        <motion.div
          className="h-full rounded-full"
          style={{ background: accent }}
          initial={{ width: 0 }}
          whileInView={{ width: positive ? "78%" : "42%" }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.3, duration: 1, ease: "easeOut" }}
        />
      </div>
    </motion.article>
  );
}
