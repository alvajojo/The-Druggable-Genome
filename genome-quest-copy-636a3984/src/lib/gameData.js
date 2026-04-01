// ============================
// GenomeQuest Game Data
// ============================

export const CATEGORIES = {
  IDG_BASICS: { id: 'idg_basics', label: 'IDG Basics', color: 'primary', icon: 'Pill' },
  PROTEIN_FAMILIES: { id: 'protein_families', label: 'Protein Families', color: 'chart-2', icon: 'Dna' },
  GTEX_BASICS: { id: 'gtex_basics', label: 'GTEx Basics', color: 'chart-3', icon: 'Activity' },
  TISSUE_EXPRESSION: { id: 'tissue_expression', label: 'Tissue Expression', color: 'chart-4', icon: 'Heart' },
  DRUG_TARGETS: { id: 'drug_targets', label: 'Drug Targets', color: 'chart-5', icon: 'Target' },
};

export const QUIZ_QUESTIONS = [
  // IDG Basics
  {
    id: 1,
    category: 'idg_basics',
    difficulty: 2,
    question: "What does IDG stand for?",
    options: [
      "Illuminating the Druggable Genome",
      "International Drug Genetics",
      "Identifying Disease Genes",
      "Integrating Drug Genomics"
    ],
    correctIndex: 0,
    explanation: "IDG stands for 'Illuminating the Druggable Genome'. It's an NIH Common Fund program launched in 2014 to improve understanding of understudied proteins that could be targeted by drugs."
  },
  {
    id: 2,
    category: 'idg_basics',
    difficulty: 2,
    question: "How many protein families does the IDG program focus on?",
    options: ["2", "3", "4", "5"],
    correctIndex: 1,
    explanation: "IDG focuses on 3 key protein families: G-protein coupled receptors (GPCRs), ion channels, and protein kinases. These families contain many understudied members with high drug-targeting potential."
  },
  {
    id: 3,
    category: 'idg_basics',
    difficulty: 2,
    question: "What percentage of the 'druggable' proteome is currently targeted by FDA-approved drugs?",
    options: ["1-2%", "5-10%", "25-30%", "50-60%"],
    correctIndex: 1,
    explanation: "Only 5-10% of the estimated 4,000 druggable proteins are currently targeted by FDA-approved drugs, representing enormous untapped therapeutic potential."
  },
  {
    id: 4,
    category: 'idg_basics',
    difficulty: 2,
    question: "What is PHAROS in the context of IDG?",
    options: [
      "A drug screening laboratory",
      "A website aggregating data on human protein targets",
      "A clinical trial database",
      "A gene editing tool"
    ],
    correctIndex: 1,
    explanation: "PHAROS is a key IDG resource that combines data from over 100 data sources, allowing users to access, query, filter, and download data on all human protein targets."
  },
  {
    id: 5,
    category: 'idg_basics',
    difficulty: 2,
    question: "When was the IDG program launched by the NIH?",
    options: ["2008", "2011", "2014", "2018"],
    correctIndex: 2,
    explanation: "The IDG program was launched in 2014 as a three-year pilot, then expanded into its Implementation Phase in 2017 with five major initiatives."
  },
  {
    id: 6,
    category: 'idg_basics',
    difficulty: 2,
    question: "Approximately how many proteins are estimated to be 'druggable'?",
    options: ["500", "1,000", "4,000", "20,000"],
    correctIndex: 2,
    explanation: "It's estimated that as many as 4,000 proteins are susceptible to targeting by pharmaceuticals, but most remain unstudied as drug targets."
  },
  {
    id: 7,
    category: 'idg_basics',
    difficulty: 3,
    question: "What does the term 'dark proteins' refer to in the IDG context?",
    options: [
      "Proteins that are toxic",
      "Understudied proteins with little known function",
      "Proteins found only in dark tissue",
      "Proteins that degrade in light"
    ],
    correctIndex: 1,
    explanation: "'Dark proteins' are understudied proteins within the known druggable genome — proteins we know exist but don't yet understand well enough to develop therapeutics for."
  },
  {
    id: 8,
    category: 'idg_basics',
    difficulty: 3,
    question: "Which NIH program collaborates with IDG to study gene function using mouse models?",
    options: ["ENCODE", "KOMP2", "All of Us", "HMP"],
    correctIndex: 1,
    explanation: "IDG collaborates with KOMP2 (Knockout Mouse Phenotyping) to share information, enhance prioritization of unknown genes, and accelerate phenotyping studies relevant to health and disease."
  },

  // Protein Families
  {
    id: 9,
    category: 'protein_families',
    difficulty: 2,
    question: "What does GPCR stand for?",
    options: [
      "Gene Protein Coding Region",
      "G-Protein Coupled Receptor",
      "Genomic Pattern Classification Resource",
      "General Protein Complex Regulator"
    ],
    correctIndex: 1,
    explanation: "GPCRs (G-Protein Coupled Receptors) are one of the three protein families studied by IDG. They are the largest family of membrane receptors and are targeted by ~34% of all FDA-approved drugs."
  },
  {
    id: 10,
    category: 'protein_families',
    difficulty: 2,
    question: "Which of these is NOT one of the three IDG protein families?",
    options: ["GPCRs", "Ion Channels", "Transcription Factors", "Protein Kinases"],
    correctIndex: 2,
    explanation: "The three IDG protein families are GPCRs, Ion Channels, and Protein Kinases. Transcription factors, while important in biology, are not one of the three families studied by IDG."
  },
  {
    id: 11,
    category: 'protein_families',
    difficulty: 2,
    question: "What do protein kinases primarily do in cells?",
    options: [
      "Transport oxygen",
      "Add phosphate groups to other proteins",
      "Break down glucose",
      "Synthesize DNA"
    ],
    correctIndex: 1,
    explanation: "Protein kinases are enzymes that modify other proteins by adding phosphate groups (phosphorylation), which acts as a molecular 'switch' to control many cellular processes including growth and signaling."
  },
  {
    id: 12,
    category: 'protein_families',
    difficulty: 2,
    question: "What do ion channels control?",
    options: [
      "The flow of ions across cell membranes",
      "DNA replication speed",
      "Protein folding",
      "Cell division timing"
    ],
    correctIndex: 0,
    explanation: "Ion channels are pore-forming proteins that allow specific ions (like sodium, potassium, calcium) to flow across cell membranes, controlling nerve impulses, muscle contraction, and many other processes."
  },
  {
    id: 13,
    category: 'protein_families',
    difficulty: 2,
    question: "Which IDG protein family is the most common target of existing FDA-approved drugs?",
    options: ["Ion Channels", "Protein Kinases", "GPCRs", "All three equally"],
    correctIndex: 2,
    explanation: "GPCRs are the most heavily drugged protein family — approximately 34% of all FDA-approved drugs target GPCRs, making them the single largest class of drug targets."
  },
  {
    id: 14,
    category: 'protein_families',
    difficulty: 3,
    question: "CDK6 is a well-studied kinase involved in cancer. CDK16 is an understudied relative. What does CDK stand for?",
    options: [
      "Cyclin-Dependent Kinase",
      "Cell Division Kinase",
      "Chromatin Domain Kinase",
      "Cytokine-Derived Kinase"
    ],
    correctIndex: 0,
    explanation: "CDK stands for Cyclin-Dependent Kinase. CDK6 is known to be involved in cancer and has approved drugs. CDK16 is understudied but has been linked to cancer — a perfect example of the kind of 'dark' protein IDG aims to illuminate."
  },
  {
    id: 15,
    category: 'protein_families',
    difficulty: 3,
    question: "Non-olfactory GPCRs are specifically studied by IDG. What do olfactory GPCRs do?",
    options: [
      "Control hunger",
      "Detect smell",
      "Regulate blood pressure",
      "Process visual signals"
    ],
    correctIndex: 1,
    explanation: "Olfactory GPCRs are smell receptors in the nose. IDG focuses on non-olfactory GPCRs — the ones involved in processes like neurotransmission, hormone signaling, and inflammation — which have greater therapeutic potential."
  },

  // GTEx Basics
  {
    id: 16,
    category: 'gtex_basics',
    difficulty: 2,
    question: "What does GTEx stand for?",
    options: [
      "Genome Transcription Expression",
      "Genotype-Tissue Expression",
      "Gene Therapy Exchange",
      "Genetic Testing Experiment"
    ],
    correctIndex: 1,
    explanation: "GTEx stands for Genotype-Tissue Expression. It's a comprehensive project studying how genetic variation affects gene expression across different human tissues."
  },
  {
    id: 17,
    category: 'gtex_basics',
    difficulty: 2,
    question: "How many non-diseased tissue types does the Adult GTEx project sample from?",
    options: ["12", "28", "54", "100"],
    correctIndex: 2,
    explanation: "The Adult GTEx project collects samples from 54 non-diseased tissue sites across the human body, providing an unprecedented view of gene expression across tissues."
  },
  {
    id: 18,
    category: 'gtex_basics',
    difficulty: 2,
    question: "Approximately how many adult individuals have been sampled in GTEx?",
    options: ["100", "500", "1,000", "10,000"],
    correctIndex: 2,
    explanation: "GTEx contains data from approximately 1,000 adult individuals, providing a robust dataset to study the relationship between genetic variation and gene expression."
  },
  {
    id: 19,
    category: 'gtex_basics',
    difficulty: 2,
    question: "What does TPM stand for in GTEx expression data?",
    options: [
      "Total Protein Mass",
      "Transcripts Per Million",
      "Tissue Performance Metric",
      "Transcription Promoter Marker"
    ],
    correctIndex: 1,
    explanation: "TPM (Transcripts Per Million) is the unit used to measure gene expression levels in GTEx. It normalizes for gene length and sequencing depth, making expression levels comparable across samples."
  },
  {
    id: 20,
    category: 'gtex_basics',
    difficulty: 2,
    question: "What sequencing technology is used for gene expression in GTEx?",
    options: ["Microarray", "RNA-Seq", "Mass Spectrometry", "CRISPR screening"],
    correctIndex: 1,
    explanation: "GTEx uses RNA-Seq (RNA sequencing) to measure gene expression. It also uses Whole Genome Sequencing (WGS) for genotyping, allowing researchers to link genetic variants to expression changes."
  },
  {
    id: 21,
    category: 'gtex_basics',
    difficulty: 2,
    question: "What is an eQTL?",
    options: [
      "A type of gene mutation",
      "A genetic variant that influences gene expression levels",
      "An enzyme that repairs DNA",
      "A type of RNA molecule"
    ],
    correctIndex: 1,
    explanation: "An eQTL (expression Quantitative Trait Locus) is a genetic variant (like a SNP) that influences the expression level of a gene. GTEx has mapped eQTLs across all 54 tissues."
  },
  {
    id: 22,
    category: 'gtex_basics',
    difficulty: 3,
    question: "Why does GTEx use TPM units instead of RPKM?",
    options: [
      "TPM is faster to calculate",
      "TPM values sum to the same number across samples, making them more comparable",
      "RPKM is no longer supported by software",
      "TPM is the only unit accepted by journals"
    ],
    correctIndex: 1,
    explanation: "TPM is preferred because TPM values for all genes in a sample always sum to the same total (1 million), making it easier to compare proportions of expression across different samples and tissues."
  },
  {
    id: 23,
    category: 'gtex_basics',
    difficulty: 3,
    question: "What is dGTEx?",
    options: [
      "A digital version of GTEx",
      "A degraded GTEx sample collection",
      "The Developmental GTEx project studying development-specific gene expression",
      "A database of GTEx donor demographics"
    ],
    correctIndex: 2,
    explanation: "dGTEx (Developmental GTEx) is a newer project studying how genetic effects on gene expression change during human development, complementing the adult-focused original GTEx project."
  },

  // Tissue Expression
  {
    id: 24,
    category: 'tissue_expression',
    difficulty: 2,
    question: "Which of these is a tissue type sampled in GTEx?",
    options: ["Bone marrow", "Adipose (fat) tissue", "Hair follicle", "Fingernail"],
    correctIndex: 1,
    explanation: "Adipose (fat) tissue is one of the 54 tissue types in GTEx. GTEx includes both subcutaneous adipose (under the skin) and visceral adipose (around organs)."
  },
  {
    id: 25,
    category: 'tissue_expression',
    difficulty: 1,
    question: "The concept of 'tissue-specific expression' means:",
    options: [
      "A gene is expressed at different levels in different tissues",
      "A gene only exists in one tissue",
      "Tissues can only express one gene at a time",
      "Gene expression doesn't change between tissues"
    ],
    correctIndex: 0,
    explanation: "Tissue-specific expression means that genes can be turned on (expressed) at different levels in different tissues. For example, insulin is highly expressed in the pancreas but not in muscle."
  },
  {
    id: 26,
    category: 'tissue_expression',
    difficulty: 2,
    question: "GTEx collects samples from multiple brain regions. Which is NOT a GTEx brain region?",
    options: ["Cerebellum", "Frontal Cortex", "Hippocampus", "Thalamus"],
    correctIndex: 3,
    explanation: "GTEx samples multiple brain regions including the cerebellum, frontal cortex, hippocampus, caudate, putamen, hypothalamus, and others — but each has specific criteria for inclusion."
  },
  {
    id: 27,
    category: 'tissue_expression',
    difficulty: 2,
    question: "Why does GTEx collect samples from non-diseased tissues?",
    options: [
      "Diseased tissues are too expensive to process",
      "To establish a baseline of normal gene expression across tissues",
      "Diseased tissues don't have gene expression",
      "Legal restrictions prevent disease tissue collection"
    ],
    correctIndex: 1,
    explanation: "GTEx intentionally collects non-diseased tissues to establish a comprehensive reference of normal gene expression. This baseline helps researchers understand how disease states alter gene expression."
  },
  {
    id: 28,
    category: 'tissue_expression',
    difficulty: 2,
    question: "GTEx also offers single-cell data. What does this allow researchers to study?",
    options: [
      "Gene expression in individual cells rather than bulk tissue",
      "How cells move between tissues",
      "The size of individual cells",
      "Cell division speed"
    ],
    correctIndex: 0,
    explanation: "Single-cell data lets researchers see gene expression in individual cells, revealing that what looks like one 'tissue' is actually a mixture of many cell types, each with distinct expression patterns."
  },
  {
    id: 29,
    category: 'tissue_expression',
    difficulty: 3,
    question: "What is 'ischemic time' in the context of GTEx sample collection?",
    options: [
      "Time the donor spent in the hospital",
      "Time between death and tissue preservation",
      "Duration of the sequencing run",
      "Time to analyze the data"
    ],
    correctIndex: 1,
    explanation: "Ischemic time is the time between a donor's death and when the tissue is preserved. Shorter ischemic times generally mean better RNA quality. GTEx carefully tracks this for all samples."
  },

  // Drug Targets
  {
    id: 30,
    category: 'drug_targets',
    difficulty: 2,
    question: "What makes a protein 'druggable'?",
    options: [
      "It can be targeted by a pharmaceutical compound",
      "It is found in the bloodstream",
      "It is made in a lab",
      "It was discovered using drugs"
    ],
    correctIndex: 0,
    explanation: "A 'druggable' protein is one whose activity can be modulated (turned up, down, or blocked) by a small molecule drug, antibody, or other therapeutic agent."
  },
  {
    id: 31,
    category: 'drug_targets',
    difficulty: 2,
    question: "How can GTEx data help drug development?",
    options: [
      "By manufacturing drugs",
      "By showing which tissues a drug target gene is expressed in, predicting efficacy and side effects",
      "By directly testing drugs on tissue samples",
      "By replacing clinical trials"
    ],
    correctIndex: 1,
    explanation: "GTEx expression data reveals where drug target genes are active in the body. If a target is expressed in many tissues, drugs hitting it might cause more side effects. Tissue-specific targets are often more desirable."
  },
  {
    id: 32,
    category: 'drug_targets',
    difficulty: 2,
    question: "IDG developed molecular probes for 100+ understudied proteins. What are molecular probes?",
    options: [
      "Microscopic surgical tools",
      "Small molecules that bind to specific proteins to study their function",
      "Radioactive tracers for imaging",
      "Antibiotics"
    ],
    correctIndex: 1,
    explanation: "Molecular probes are small molecules specifically designed to bind to and modulate individual proteins. They are essential research tools that help scientists understand what a protein does in cells."
  },
  {
    id: 33,
    category: 'drug_targets',
    difficulty: 3,
    question: "How can combining IDG and GTEx data accelerate drug discovery?",
    options: [
      "They use the same laboratory equipment",
      "IDG identifies druggable targets while GTEx shows where they're expressed, predicting therapeutic applications",
      "They share the same funding source",
      "They study the exact same proteins"
    ],
    correctIndex: 1,
    explanation: "By combining IDG's knowledge of understudied druggable proteins with GTEx's tissue expression atlas, researchers can predict which tissues a new drug target is relevant to, guiding therapeutic development."
  },
  {
    id: 34,
    category: 'drug_targets',
    difficulty: 3,
    question: "What is a 'target development level' (TDL) in Pharos?",
    options: [
      "How many labs are studying a protein",
      "A classification of how much is known about a protein as a drug target",
      "The cost to develop a drug",
      "The FDA approval stage"
    ],
    correctIndex: 1,
    explanation: "TDL classifies proteins from Tclin (clinical targets with approved drugs) to Tdark (virtually unstudied). The levels are: Tclin → Tchem → Tbio → Tdark, with IDG focusing on illuminating the darker targets."
  },
  {
    id: 35,
    category: 'drug_targets',
    difficulty: 2,
    question: "Which organization funds both the IDG and GTEx programs?",
    options: ["WHO", "NIH", "FDA", "CDC"],
    correctIndex: 1,
    explanation: "Both IDG and GTEx are funded by the NIH (National Institutes of Health) Common Fund, which supports cross-cutting programs that address high-priority challenges in biomedical research."
  },
];

// Tissue matching game data
export const TISSUES = [
  { name: "Brain", region: "head", description: "GTEx samples 13 brain regions including cerebellum, cortex, and hippocampus" },
  { name: "Heart", region: "chest", description: "Left ventricle and atrial appendage are sampled" },
  { name: "Lung", region: "chest", description: "Sampled for gene expression and histology" },
  { name: "Liver", region: "abdomen", description: "Key metabolic organ, important for drug metabolism studies" },
  { name: "Kidney", region: "abdomen", description: "Cortex and medulla may be sampled" },
  { name: "Stomach", region: "abdomen", description: "Part of the gastrointestinal tissue collection" },
  { name: "Skin", region: "body", description: "Both sun-exposed and not sun-exposed skin are sampled" },
  { name: "Muscle", region: "body", description: "Skeletal muscle is one of the most commonly sampled tissues" },
  { name: "Pancreas", region: "abdomen", description: "Important for studying diabetes-related gene expression" },
  { name: "Thyroid", region: "neck", description: "One of the tissues with the most detected eQTLs" },
  { name: "Adipose", region: "body", description: "Both subcutaneous and visceral (omental) fat tissue" },
  { name: "Blood", region: "body", description: "Whole blood is sampled for expression analysis" },
];

// Protein sorting game
export const PROTEIN_SORT_DATA = [
  // GPCRs
  { name: "Serotonin Receptor (5-HT2A)", family: "GPCR", hint: "Targeted by antipsychotics and antidepressants" },
  { name: "Beta-2 Adrenergic Receptor", family: "GPCR", hint: "Targeted by asthma medications like albuterol" },
  { name: "Dopamine D2 Receptor", family: "GPCR", hint: "Key target for antipsychotic drugs" },
  { name: "Opioid Receptor (MOR)", family: "GPCR", hint: "Targeted by pain medications like morphine" },
  { name: "Histamine H1 Receptor", family: "GPCR", hint: "Targeted by antihistamine allergy medications" },
  { name: "Angiotensin II Receptor", family: "GPCR", hint: "Targeted by blood pressure medications (ARBs)" },

  // Ion Channels
  { name: "Voltage-gated Sodium Channel (Nav1.7)", family: "Ion Channel", hint: "Involved in pain sensation" },
  { name: "GABA-A Receptor", family: "Ion Channel", hint: "Targeted by benzodiazepines for anxiety" },
  { name: "NMDA Receptor", family: "Ion Channel", hint: "Glutamate receptor involved in memory and learning" },
  { name: "Potassium Channel (hERG)", family: "Ion Channel", hint: "Critical for heart rhythm; drug safety screening target" },
  { name: "Calcium Channel (Cav1.2)", family: "Ion Channel", hint: "Targeted by blood pressure drugs like amlodipine" },
  { name: "Nicotinic Acetylcholine Receptor", family: "Ion Channel", hint: "Targeted by smoking cessation drugs" },

  // Kinases
  { name: "EGFR (Epidermal Growth Factor Receptor)", family: "Kinase", hint: "Targeted in lung cancer treatment" },
  { name: "BCR-ABL", family: "Kinase", hint: "Target of imatinib (Gleevec) for leukemia" },
  { name: "BRAF", family: "Kinase", hint: "Mutated in melanoma; targeted by vemurafenib" },
  { name: "CDK4/6", family: "Kinase", hint: "Targeted in breast cancer treatment" },
  { name: "JAK2", family: "Kinase", hint: "Involved in blood disorders and inflammatory disease" },
  { name: "mTOR", family: "Kinase", hint: "Targeted by immunosuppressant rapamycin" },
];

export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

QUIZ_QUESTIONS.push(
  {
    id: 36,
    category: 'protein_families',
    difficulty: 3,
    question: "Which G-protein subtype directly activates adenylyl cyclase to increase intracellular cAMP?",
    options: ["Gq/11", "Gs", "Gi/o", "G12/13"],
    correctIndex: 1,
    explanation: "The Gs (stimulatory) pathway activates adenylyl cyclase, raising cAMP. Gq activates phospholipase C, Gi/o inhibits adenylyl cyclase, and G12/13 activates Rho GTPases."
  },
  {
    id: 37,
    category: 'protein_families',
    difficulty: 3,
    question: "The hERG potassium channel is critical for cardiac safety screening. What does hERG stand for?",
    options: ["Human Ether-a-go-go Related Gene", "High Expression Regulatory Gene", "Human Electrolyte Regulatory Gating", "Heteromeric Excitatory Receptor Gene"],
    correctIndex: 0,
    explanation: "hERG (Human Ether-a-go-go Related Gene) encodes a potassium channel essential for cardiac repolarization. Blocking it can cause fatal arrhythmias."
  },
  {
    id: 38,
    category: 'idg_basics',
    difficulty: 3,
    question: "In the Pharos TDL classification, what distinguishes a Tbio protein from a Tdark protein?",
    options: [
      "Tbio have FDA-approved drugs; Tdark do not",
      "Tbio have selective chemical tools but no drugs; Tdark lack even that",
      "Tbio are blood-expressed; Tdark are not",
      "Tbio have solved 3D structures; Tdark do not"
    ],
    correctIndex: 1,
    explanation: "Tbio proteins have biological activity data or selective probes but no approved drugs. Tdark proteins have virtually no published data."
  },
  {
    id: 39,
    category: 'gtex_basics',
    difficulty: 3,
    question: "What is the key difference between a cis-eQTL and a trans-eQTL?",
    options: [
      "cis-eQTLs are in coding regions; trans are in promoters",
      "cis-eQTLs affect nearby genes on the same chromosome; trans-eQTLs affect distant or different-chromosome genes",
      "cis-eQTLs are tissue-specific; trans are shared across tissues",
      "cis-eQTLs increase expression; trans decrease it"
    ],
    correctIndex: 1,
    explanation: "cis-eQTLs regulate nearby genes (within ~1 Mb). trans-eQTLs affect distant genes on the same or different chromosomes."
  },
  {
    id: 40,
    category: 'tissue_expression',
    difficulty: 3,
    question: "Which metric best quantifies how tissue-specific a gene's expression pattern is across GTEx tissues?",
    options: ["Mean TPM", "Tau score", "Total read count", "Number of eQTLs"],
    correctIndex: 1,
    explanation: "The Tau score ranges from 0 (ubiquitous) to 1 (single-tissue specific). It is a standard metric for tissue-specificity in multi-tissue datasets like GTEx."
  },
  {
    id: 41,
    category: 'drug_targets',
    difficulty: 3,
    question: "Imatinib (Gleevec) revolutionized cancer treatment. Why was it a landmark for targeted therapy?",
    options: [
      "It was the first antibody-based cancer drug",
      "It specifically inhibited BCR-ABL kinase caused by the Philadelphia chromosome translocation in CML",
      "It targeted a GPCR involved in tumor blood supply",
      "It was developed using CRISPR screening"
    ],
    correctIndex: 1,
    explanation: "Imatinib targets BCR-ABL, the fusion kinase from the Philadelphia chromosome translocation in CML, with far fewer side effects than chemotherapy."
  },
  {
    id: 42,
    category: 'gtex_basics',
    difficulty: 3,
    question: "Why might two GTEx Brain tissues show dramatically different gene expression profiles?",
    options: [
      "RNA quality varies between brain regions",
      "Different brain regions have distinct cell-type compositions and functional specializations",
      "Brain samples are frequently mislabeled",
      "The brain expresses fewer genes than other organs"
    ],
    correctIndex: 1,
    explanation: "Different brain regions have distinct cell types and functions, producing very different expression profiles even within the same organ."
  }
);

export function getQuestionsByCategory(category) {
  return QUIZ_QUESTIONS.filter(q => q.category === category);
}

export function getQuestionsByDifficulty(difficulty) {
  return QUIZ_QUESTIONS.filter(q => q.difficulty === difficulty);
}