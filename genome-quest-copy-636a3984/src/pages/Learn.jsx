import { motion } from "framer-motion";
import { Pill, Activity, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { useState } from "react";

const DATASETS = [
  {
    id: "idg",
    icon: Pill,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    gradient: "from-primary/10 to-primary/5",
    border: "border-primary/20",
    title: "Illuminating the Druggable Genome (IDG)",
    subtitle: "NIH Common Fund Program · Launched 2014",
    summary:
      "IDG is an NIH initiative to shine light on thousands of understudied human proteins that could be targeted by new medicines — but remain poorly understood.",
    url: "https://pharos.nih.gov",
    urlLabel: "Explore PHAROS →",
    sections: [
      {
        heading: "The Problem",
        body: "Of the ~4,000 proteins scientists believe can be targeted by drugs, only 5–10% are currently addressed by FDA-approved medicines. The rest are largely unstudied — sometimes called 'dark proteins'.",
      },
      {
        heading: "The Three Protein Families",
        body: "IDG focuses on three well-known druggable families with many understudied members:\n• GPCRs (G-Protein Coupled Receptors) — the largest family of membrane receptors, targeted by ~34% of all FDA-approved drugs.\n• Ion Channels — pore-forming proteins that control ion flow across cell membranes, essential for nerve and muscle function.\n• Protein Kinases — enzymes that switch other proteins on/off via phosphorylation, central to cancer and many other diseases.",
      },
      {
        heading: "Key Resource: PHAROS",
        body: "PHAROS is IDG's flagship database, aggregating data from 100+ sources into a single portal. It classifies each protein by its 'Target Development Level' (TDL): from Tclin (drugs exist) → Tchem → Tbio → Tdark (virtually nothing is known).",
      },
      {
        heading: "What IDG Produces",
        body: "Molecular probes, transgenic mouse lines, recombinant cell lines, and digital tools for 100+ understudied GPCRs, ion channels, and kinases — all freely available to the research community.",
      },
    ],
  },
  {
    id: "gtex",
    icon: Activity,
    iconColor: "text-accent",
    iconBg: "bg-accent/10",
    gradient: "from-accent/10 to-accent/5",
    border: "border-accent/20",
    title: "Genotype-Tissue Expression (GTEx)",
    subtitle: "NIH Common Fund Program · Adult & Developmental",
    summary:
      "GTEx is a comprehensive atlas of gene expression across human tissues, revealing how genetic variation influences which genes are active — and where in the body.",
    url: "https://gtexportal.org",
    urlLabel: "Explore GTEx Portal →",
    sections: [
      {
        heading: "What GTEx Measures",
        body: "GTEx collects samples from 54 non-diseased tissue types (brain regions, heart, liver, skin, muscle, blood, and more) from ~1,000 adult donors, then uses RNA-Seq to quantify gene expression in each tissue.",
      },
      {
        heading: "Why 54 Tissues?",
        body: "Different tissues express genes at very different levels. A gene might be highly active in the liver but silent in the brain. Having 54 tissues provides an unprecedented map of where every gene is 'turned on' in the body.",
      },
      {
        heading: "Expression Units: TPM",
        body: "Gene expression is measured in TPM (Transcripts Per Million). TPM normalizes for both gene length and sequencing depth, and the values for all genes in a sample always sum to 1,000,000 — making samples directly comparable.",
      },
      {
        heading: "eQTLs: Linking DNA to Expression",
        body: "An eQTL (expression Quantitative Trait Locus) is a genetic variant (like a SNP) that influences how much a gene is expressed. GTEx has mapped eQTLs across all 54 tissues, revealing how your DNA shapes gene activity throughout the body.",
      },
      {
        heading: "Drug Discovery Applications",
        body: "Knowing where a drug target gene is expressed predicts both where a drug will work and where it might cause side effects. Combining GTEx expression maps with IDG's understudied protein catalog can guide the next generation of therapeutics.",
      },
    ],
  },
];

function DatasetCard({ dataset }) {
  const [openSection, setOpenSection] = useState(null);
  const Icon = dataset.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-br ${dataset.gradient} rounded-2xl border ${dataset.border} p-6 sm:p-8`}
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl ${dataset.iconBg} flex items-center justify-center shrink-0`}>
          <Icon className={`w-6 h-6 ${dataset.iconColor}`} />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-heading font-bold leading-snug">{dataset.title}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{dataset.subtitle}</p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{dataset.summary}</p>

      {/* Expandable sections */}
      <div className="space-y-2">
        {dataset.sections.map((section, i) => {
          const isOpen = openSection === i;
          return (
            <div key={i} className="bg-card/70 rounded-xl border border-border overflow-hidden">
              <button
                onClick={() => setOpenSection(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/30 transition-colors"
              >
                <span className="text-sm font-semibold">{section.heading}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
              </button>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-4 pb-4"
                >
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {section.body}
                  </p>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Link */}
      <a
        href={dataset.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 mt-5 text-sm font-semibold ${dataset.iconColor} hover:underline`}
      >
        <ExternalLink className="w-3.5 h-3.5" />
        {dataset.urlLabel}
      </a>
    </motion.div>
  );
}

export default function Learn() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-20 pb-24 sm:pb-12">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-heading font-bold mb-2">The Datasets</h1>
        <p className="text-muted-foreground mb-10">
          Learn about the two key biological datasets behind this game before you play.
        </p>
        <div className="space-y-6">
          {DATASETS.map((ds) => (
            <DatasetCard key={ds.id} dataset={ds} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}