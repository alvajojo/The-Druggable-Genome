import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Layers, Dna, Activity, Pill, Heart, Sparkles, GraduationCap } from "lucide-react";
import { CATEGORIES } from "../lib/gameData";

const GAME_MODES = [
  {
    title: "Explore the Datasets",
    description: "Read introductions to IDG and GTEx — what they are, why they matter, and how they connect to drug discovery.",
    path: "/learn",
    icon: GraduationCap,
    gradient: "from-chart-3/20 to-chart-3/5",
    iconColor: "text-chart-3",
  },
  {
    title: "Knowledge Quiz",
    description: "Test your understanding of IDG & GTEx data across multiple categories and difficulty levels.",
    path: "/quiz",
    icon: BookOpen,
    gradient: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    title: "Protein Family Sort",
    description: "Drag proteins into the correct family — GPCRs, Ion Channels, or Kinases.",
    path: "/protein-sort",
    icon: Layers,
    gradient: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
];

const FACTS = [
  { icon: Dna, text: "Only 5-10% of ~4,000 druggable proteins are targeted by current drugs" },
  { icon: Activity, text: "GTEx measures gene expression across 54 tissue types from ~1,000 donors" },
  { icon: Pill, text: "GPCRs are targeted by ~34% of all FDA-approved drugs" },
  { icon: Heart, text: "Both IDG & GTEx are funded by the NIH Common Fund" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="pb-24 sm:pb-12">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8" />
        <div className="max-w-5xl mx-auto px-4 pt-16 pb-12 sm:pt-24 sm:pb-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Learn Genomics Through Play
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight leading-tight mb-4">
              Explore the
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Druggable Genome</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto">
              An interactive game teaching you about the data behind{" "}
              <span className="font-semibold text-foreground">IDG</span> (druggable proteins) and{" "}
              <span className="font-semibold text-foreground">GTEx</span> (tissue gene expression).
            </p>
          </motion.div>
        </div>
      </section>

      {/* Game Modes */}
      <section className="max-w-5xl mx-auto px-4 -mt-4">
        <div className="grid sm:grid-cols-2 gap-4">
          {GAME_MODES.map((mode, i) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.path}
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.15 * i, duration: 0.5 }}
              >
                <Link
                  to={mode.path}
                  className={`group block bg-gradient-to-br ${mode.gradient} rounded-2xl border border-border p-6 sm:p-8 transition-all hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-card flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                    <Icon className={`w-6 h-6 ${mode.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-heading font-semibold mb-2">{mode.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mode.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Categories preview */}
      <section className="max-w-5xl mx-auto px-4 mt-16">
        <motion.h2
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.3 }}
          className="text-sm font-heading font-semibold text-muted-foreground uppercase tracking-wider mb-4"
        >
          Quiz Categories
        </motion.h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Object.values(CATEGORIES).map((cat, i) => (
            <motion.div
              key={cat.id}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.35 + i * 0.05 }}
              className="bg-card rounded-xl border border-border p-4 text-center"
            >
              <div className="text-xs font-medium text-muted-foreground">{cat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fun Facts */}
      <section className="max-w-5xl mx-auto px-4 mt-16">
        <motion.h2
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.5 }}
          className="text-sm font-heading font-semibold text-muted-foreground uppercase tracking-wider mb-4"
        >
          Did You Know?
        </motion.h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.55 + i * 0.08 }}
                className="flex items-start gap-3 bg-card rounded-xl border border-border p-4"
              >
                <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground leading-relaxed">{fact.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}