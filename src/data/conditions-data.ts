export interface Trial {
  id: string;
  nctId: string;
  phase: string;
  title: string;
  sponsor: string;
  description: string;
  duration: string;
  location: string;
  matchScore: number;
}

export interface PatientStory {
  quote: string;
  name: string;
  condition: string;
  region: string;
  flag: string;
  status: string;
}

export interface PAG {
  name: string;
  description: string;
  linkText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ResourceItem {
  title: string;
  description: string;
  linkText: string;
  url: string;
}

export interface ConditionDetail {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  description: string;
  shortStat: string;
  activeTrialsCount: number;
  regions: ("US" | "UAE")[];
  whatIsText: string;
  keySymptomsOverview: string;
  causesOverview: string;
  treatmentsOverview: string;
  symptomsList: string[];
  qualityOfLifeImpact: string;
  causesList: string[];
  activeGlobalTrials: string;
  symptomFrequencyPct: number;
  trialImprovementRatePct: number;
  avgTrialDuration: string;
  symptomBars: { label: string; pct: number }[];
  treatmentOptions: { number: number; title: string; description: string }[];
  trials: Trial[];
  pipeline: { phase1: number; phase2: number; phase3: number };
  patientStories: PatientStory[];
  faqs: FAQItem[];
  resources: ResourceItem[];
}

export interface CategoryData {
  id: string;
  name: string;
  count: number;
  color: string;
  bgLight: string;
  regions: ("US" | "UAE")[];
  description: string;
  totalActiveTrials: number;
  hotspot: { x: number; y: number; label: string };
  bodySection?: "upper" | "middle" | "lower";
  videoSrc?: string;
  pags: PAG[];
  patientStories: PatientStory[];
}

export const CATEGORIES: CategoryData[] = [
  {
    id: "oncology",
    name: "Oncology (Cancer)",
    count: 4,
    color: "#ED248F",
    bgLight: "rgba(237, 36, 143, 0.12)",
    regions: ["US", "UAE"],
    description: "Cancers of every type and stage, from common tumours to rare malignancies, and the research racing to treat them.",
    totalActiveTrials: 246,
    hotspot: { x: 50, y: 38, label: "Chest & Pelvic Region" },
    bodySection: "middle",
    videoSrc: "/videos/abdomen_lymphatic.mp4",
    pags: [
      {
        name: "Susan G. Komen",
        description: "Susan G. Komen is the world's leading breast cancer organization.",
        linkText: "Learn more →",
      },
      {
        name: "Breast Cancer Research Foundation",
        description: "The BCRF is the highest-rated breast cancer organization in the US.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“I didn't know clinical trials were free. HEKMA changed everything about how I understood my options.”",
        name: "James T.",
        condition: "Breast Cancer (caregiver)",
        region: "US",
        flag: "🇺🇸",
        status: "In remission",
      },
    ],
  },
  {
    id: "neurology",
    name: "Neurology & Brain",
    count: 3,
    color: "#7948A5",
    bgLight: "rgba(121, 72, 165, 0.12)",
    regions: ["US", "UAE"],
    description: "Conditions of the brain, spine, and nervous system, including epilepsy, MS, Parkinson's, and Alzheimer's disease.",
    totalActiveTrials: 116,
    hotspot: { x: 50, y: 11, label: "Cranial & Brain Structure" },
    bodySection: "upper",
    videoSrc: "/videos/head_brain.mp4",
    pags: [
      {
        name: "Epilepsy Foundation",
        description: "The Epilepsy Foundation leads the fight to overcome the challenges of living with epilepsy.",
        linkText: "Learn more →",
      },
      {
        name: "Alzheimer's Association",
        description: "The Alzheimer's Association leads voluntary health organizations in Alzheimer's care and research.",
        linkText: "Learn more →",
      },
      {
        name: "Epilepsy Foundation UAE",
        description: "Supporting patients with epilepsy across the UAE with awareness, education and trial access.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“After years of failed medications, HEKMA matched me with a Phase III trial in 48 hours. I'm now 6 months seizure-free.”",
        name: "Ahmed K.",
        condition: "Epilepsy",
        region: "UAE",
        flag: "🇦🇪",
        status: "6 months seizure-free",
      },
    ],
  },
  {
    id: "immunology",
    name: "Immunology & Autoimmune",
    count: 2,
    color: "#D97706",
    bgLight: "rgba(217, 119, 6, 0.12)",
    regions: ["US"],
    description: "Conditions where the immune system mistakenly attacks healthy tissue, including lupus and rheumatoid arthritis.",
    totalActiveTrials: 84,
    hotspot: { x: 48, y: 48, label: "Lymphatic & Immune System" },
    bodySection: "middle",
    videoSrc: "/videos/abdomen_lymphatic.mp4",
    pags: [
      {
        name: "Autoimmune Association",
        description: "Dedicated to the eradication of autoimmune diseases through research and patient advocacy.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“Connecting with trial researchers through HEKMA gave me access to target therapies before they hit the market.”",
        name: "Sarah L.",
        condition: "Autoimmune Disease",
        region: "US",
        flag: "🇺🇸",
        status: "Condition stabilized",
      },
    ],
  },
  {
    id: "cardiovascular",
    name: "Cardiovascular & Metabolic",
    count: 3,
    color: "#E11D48",
    bgLight: "rgba(225, 29, 72, 0.12)",
    regions: ["US", "UAE"],
    description: "Heart, blood vessel, and metabolic conditions including heart failure, CAD, and type 2 diabetes.",
    totalActiveTrials: 142,
    hotspot: { x: 52, y: 32, label: "Cardiac & Vascular Pathways" },
    bodySection: "upper",
    videoSrc: "/videos/chest_heart_lungs.mp4",
    pags: [
      {
        name: "American Heart Association",
        description: "Fostering appropriate cardiac care and funding innovative cardiovascular trials worldwide.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“Finding a cardiometabolic trial matched to my specific risk markers gave me peace of mind.”",
        name: "Omar M.",
        condition: "Cardiovascular Disease",
        region: "UAE",
        flag: "🇦🇪",
        status: "Active trial participant",
      },
    ],
  },
  {
    id: "rare",
    name: "Rare & Genetic Diseases",
    count: 2,
    color: "#059669",
    bgLight: "rgba(5, 150, 105, 0.12)",
    regions: ["US"],
    description: "Genetic disorders affecting fewer than 200,000 people, where targeted research and gene therapy offer new hope.",
    totalActiveTrials: 68,
    hotspot: { x: 50, y: 62, label: "Skeletal & Genetic Framework" },
    bodySection: "lower",
    videoSrc: "/videos/skeleton_spine_dna.mp4",
    pags: [
      {
        name: "NORD (National Organization for Rare Disorders)",
        description: "Leading patient advocacy organization dedicated to individuals with rare diseases.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“With rare diseases, finding trial options feels impossible. HEKMA surfaced two matching studies instantly.”",
        name: "Elena R.",
        condition: "Genetic Disorder",
        region: "US",
        flag: "🇺🇸",
        status: "Gene therapy trial enrolled",
      },
    ],
  },
  {
    id: "respiratory",
    name: "Respiratory",
    count: 2,
    color: "#0284C7",
    bgLight: "rgba(2, 132, 199, 0.12)",
    regions: ["US", "UAE"],
    description: "Lung and airway conditions including asthma, COPD, pulmonary fibrosis, and cystic fibrosis.",
    totalActiveTrials: 95,
    hotspot: { x: 50, y: 30, label: "Pulmonary & Bronchial Tract" },
    bodySection: "upper",
    videoSrc: "/videos/chest_heart_lungs.mp4",
    pags: [
      {
        name: "American Lung Association",
        description: "Improving lung health and preventing lung disease through education, advocacy, and research.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“My breathing capacity improved significantly after joining a novel inhaler trial found on HEKMA.”",
        name: "David K.",
        condition: "COPD / Asthma",
        region: "US",
        flag: "🇺🇸",
        status: "Improved lung function",
      },
    ],
  },
  {
    id: "mental",
    name: "Mental Health & Psychiatry",
    count: 1,
    color: "#4F46E5",
    bgLight: "rgba(79, 70, 229, 0.12)",
    regions: ["US", "UAE"],
    description: "Psychiatric and mood disorders including treatment-resistant depression, anxiety, and PTSD.",
    totalActiveTrials: 52,
    hotspot: { x: 50, y: 15, label: "Neuropsychiatric Neural Network" },
    bodySection: "upper",
    videoSrc: "/videos/head_brain.mp4",
    pags: [
      {
        name: "NAMI (National Alliance on Mental Illness)",
        description: "The nation's largest grassroots mental health organization dedicated to building better lives.",
        linkText: "Learn more →",
      },
    ],
    patientStories: [
      {
        quote: "“The trial eligibility tool made it so easy to see if I qualified for groundbreaking neuro-stimulation research.”",
        name: "Sophia M.",
        condition: "Depression",
        region: "US",
        flag: "🇺🇸",
        status: "Participating in research",
      },
    ],
  },
];

export const CONDITIONS_DETAIL: Record<string, ConditionDetail> = {
  "breast-cancer": {
    id: "breast-cancer",
    name: "Breast Cancer",
    category: "Oncology (Cancer)",
    categoryId: "oncology",
    description: "Cancer that forms in the cells of the breasts, the most common cancer in women worldwide.",
    shortStat: "2.3M new cases/year",
    activeTrialsCount: 112,
    regions: ["US", "UAE"],
    whatIsText: "Breast cancer is the most common cancer in women worldwide, arising from cells in the breast that grow uncontrollably forming a tumor that can be seen on an x-ray or felt as a lump.",
    keySymptomsOverview: "New breast lump, Size/shape change, Skin dimpling and more.",
    causesOverview: "BRCA1 / BRCA2 gene mutations (hereditary); Dense breast tissue.",
    treatmentsOverview: "Surgery, Radiation Therapy, Hormone Therapy, Targeted Therapy and more.",
    symptomsList: [
      "New breast lump",
      "Size/shape change",
      "Skin dimpling",
      "Nipple discharge",
      "Breast pain",
      "Swollen lymph nodes",
    ],
    qualityOfLifeImpact: "Treatment affects body image, fertility, fatigue, and emotional wellbeing. With comprehensive survivorship care, most patients return to full activity. Peer support and PAG involvement are key to long-term quality of life.",
    causesList: [
      "BRCA1 / BRCA2 gene mutations (hereditary)",
      "Dense breast tissue",
      "Personal or family history of breast cancer",
      "Hormone replacement therapy (long-term combined HRT)",
    ],
    activeGlobalTrials: "91+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "New breast lump", pct: 78 },
      { label: "Size/shape change", pct: 62 },
      { label: "Skin dimpling", pct: 48 },
      { label: "Nipple discharge", pct: 35 },
    ],
    treatmentOptions: [
      { number: 1, title: "Surgery", description: "Lumpectomy (breast-conserving) or mastectomy, often combined with sentinel lymph node biopsy." },
      { number: 2, title: "Radiation Therapy", description: "Typically after lumpectomy to reduce local recurrence risk." },
      { number: 3, title: "Hormone Therapy", description: "Tamoxifen or aromatase inhibitors for ER+ cancers, taken 5–10 years." },
      { number: 4, title: "Targeted Therapy", description: "Trastuzumab (Herceptin), pertuzumab, T-DM1 for HER2+ disease." },
      { number: 5, title: "Chemotherapy", description: "Neoadjuvant or adjuvant, anthracyclines and taxanes are backbone regimens." },
      { number: 6, title: "PARP Inhibitors", description: "Olaparib / talazoparib for BRCA-mutated early or metastatic breast cancer." },
    ],
    trials: [
      {
        id: "bc-trial-1",
        nctId: "NCT05812300",
        phase: "Phase III",
        title: "A Randomized Study of Novel Antibody-Drug Conjugate in HER2-Low Metastatic Breast Cancer",
        sponsor: "Global Oncology Research",
        description: "Phase III double-blind randomized study evaluating targeted payload delivery in HER2-low advanced breast cancer.",
        duration: "52 weeks",
        location: "New York, NY / Dubai, UAE",
        matchScore: 92,
      },
    ],
    pipeline: { phase1: 22, phase2: 41, phase3: 28 },
    patientStories: [
      {
        quote: "“I didn't know clinical trials were free. HEKMA changed everything about how I understood my options.”",
        name: "James T.",
        condition: "Caregiver",
        region: "US",
        flag: "🇺🇸",
        status: "In remission",
      },
    ],
    faqs: [
      { question: "What is a clinical trial?", answer: "A clinical trial is a research study conducted to evaluate the safety and effectiveness of new medical treatments, drugs, or diagnostic procedures." },
      { question: "Is participating in a clinical trial safe?", answer: "Trials follow strict protocols overseen by institutional review boards (IRBs) and regulatory agencies to ensure patient safety and ethical oversight." },
      { question: "What does it cost to participate?", answer: "Trial-related medication, doctor visits, and specialized testing are provided at no cost to participants." },
      { question: "How long does a trial typically last?", answer: "Trial durations vary from a few months up to several years depending on the study phase and objective." },
      { question: "Who can join a clinical trial?", answer: "Eligibility depends on specific criteria like age, cancer stage, previous treatments, and overall health status." },
    ],
    resources: [
      { title: "NIH MedlinePlus", description: "Authoritative overview of Breast Cancer from the National Institutes of Health.", linkText: "Visit NIH →", url: "https://medlineplus.gov" },
    ],
  },
  "colorectal-cancer": {
    id: "colorectal-cancer",
    name: "Colorectal Cancer",
    category: "Oncology (Cancer)",
    categoryId: "oncology",
    description: "Cancer of the colon or rectum, highly treatable when caught early through screening.",
    shortStat: "3rd most common cancer",
    activeTrialsCount: 28,
    regions: ["UAE"],
    whatIsText: "Colorectal Cancer is a significant health condition affecting the colon or rectum. Early detection through routine screening significantly improves treatment outcomes.",
    keySymptomsOverview: "Condition-specific symptoms, Consult a specialist, Early diagnosis advised.",
    causesOverview: "Genetic and hereditary factors; Environmental exposures.",
    treatmentsOverview: "Medical Management, Lifestyle Modifications, Specialist Care.",
    symptomsList: ["Condition-specific symptoms", "Consult a specialist", "Early diagnosis advised"],
    qualityOfLifeImpact: "Managing this condition with proper medical care can significantly improve quality of life. A coordinated care team approach is recommended.",
    causesList: [
      "Genetic and hereditary factors",
      "Environmental exposures",
      "Lifestyle factors",
      "Unknown or idiopathic in some cases",
    ],
    activeGlobalTrials: "21+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "Condition-specific symptoms", pct: 78 },
      { label: "Consult a specialist", pct: 62 },
      { label: "Early diagnosis advised", pct: 48 },
    ],
    treatmentOptions: [
      { number: 1, title: "Medical Management", description: "Evidence-based medications tailored to disease severity and patient profile." },
      { number: 2, title: "Lifestyle Modifications", description: "Diet, exercise, and behavioral interventions as appropriate." },
      { number: 3, title: "Specialist Care", description: "Regular follow-up with a specialist in this condition." },
    ],
    trials: [],
    pipeline: { phase1: 5, phase2: 10, phase3: 6 },
    patientStories: [],
    faqs: [
      { question: "What is a clinical trial?", answer: "A research study testing new clinical interventions." },
      { question: "Is participating in a clinical trial safe?", answer: "Yes, trials adhere to strict FDA and international ethical guidelines." },
      { question: "What does it cost to participate?", answer: "Participation and study care are provided at no cost." },
      { question: "How long does a trial typically last?", answer: "Median duration is around 14 months." },
      { question: "Who can join a clinical trial?", answer: "Anyone meeting the study eligibility criteria." },
    ],
    resources: [
      { title: "NIH MedlinePlus", description: "Authoritative overview of Colorectal Cancer from NIH.", linkText: "Visit NIH →", url: "https://medlineplus.gov" },
    ],
  },
  "lung-cancer": {
    id: "lung-cancer",
    name: "Lung Cancer",
    category: "Oncology (Cancer)",
    categoryId: "oncology",
    description: "Cancer originating in the lungs, often associated with smoking but also affecting non-smokers.",
    shortStat: "2.2M new cases/year",
    activeTrialsCount: 65,
    regions: ["US"],
    whatIsText: "Lung Cancer is a major oncology condition affecting millions globally. Advances in targeted immunotherapy are revolutionizing care.",
    keySymptomsOverview: "Condition-specific symptoms, Consult a specialist, Early diagnosis advised.",
    causesOverview: "Genetic and hereditary factors; Environmental exposures.",
    treatmentsOverview: "Medical Management, Lifestyle Modifications, Specialist Care.",
    symptomsList: ["Condition-specific symptoms", "Consult a specialist", "Early diagnosis advised"],
    qualityOfLifeImpact: "Managing this condition with proper medical care can significantly improve quality of life.",
    causesList: ["Genetic and hereditary factors", "Environmental exposures", "Lifestyle factors", "Unknown or idiopathic in some cases"],
    activeGlobalTrials: "21+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "Condition-specific symptoms", pct: 78 },
      { label: "Consult a specialist", pct: 62 },
      { label: "Early diagnosis advised", pct: 48 },
    ],
    treatmentOptions: [
      { number: 1, title: "Medical Management", description: "Evidence-based targeted therapies and immunotherapies." },
      { number: 2, title: "Lifestyle Modifications", description: "Pulmonary rehabilitation and lifestyle adjustments." },
      { number: 3, title: "Specialist Care", description: "Multidisciplinary thoracic oncology care." },
    ],
    trials: [],
    pipeline: { phase1: 5, phase2: 10, phase3: 6 },
    patientStories: [],
    faqs: [
      { question: "What is a clinical trial?", answer: "Controlled medical study testing novel treatments." },
      { question: "Is participating in a clinical trial safe?", answer: "Monitored carefully by IRBs for participant safety." },
      { question: "What does it cost to participate?", answer: "Free participation with no out-of-pocket medication costs." },
    ],
    resources: [{ title: "NIH MedlinePlus", description: "Authoritative overview of Lung Cancer.", linkText: "Visit NIH →", url: "https://medlineplus.gov" }],
  },
  "prostate-cancer": {
    id: "prostate-cancer",
    name: "Prostate Cancer",
    category: "Oncology (Cancer)",
    categoryId: "oncology",
    description: "Cancer occurring in the prostate gland, often slow-growing and highly treatable.",
    shortStat: "1.4M new cases/year",
    activeTrialsCount: 41,
    regions: ["US"],
    whatIsText: "Prostate Cancer is the second most common cancer in men. Innovative radio-ligand and targeted trials offer enhanced control.",
    keySymptomsOverview: "Condition-specific symptoms, Consult a specialist, Early diagnosis advised.",
    causesOverview: "Genetic and hereditary factors; Environmental exposures.",
    treatmentsOverview: "Medical Management, Lifestyle Modifications, Specialist Care.",
    symptomsList: ["Condition-specific symptoms", "Consult a specialist", "Early diagnosis advised"],
    qualityOfLifeImpact: "Managing this condition with proper medical care can significantly improve quality of life.",
    causesList: ["Genetic and hereditary factors", "Environmental exposures", "Lifestyle factors"],
    activeGlobalTrials: "21+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "Condition-specific symptoms", pct: 78 },
      { label: "Consult a specialist", pct: 62 },
      { label: "Early diagnosis advised", pct: 48 },
    ],
    treatmentOptions: [
      { number: 1, title: "Medical Management", description: "Hormonal therapy, AR inhibitors, and novel radiopharmaceuticals." },
      { number: 2, title: "Lifestyle Modifications", description: "Diet and wellness guidance." },
      { number: 3, title: "Specialist Care", description: "Urologic oncology coordination." },
    ],
    trials: [],
    pipeline: { phase1: 5, phase2: 10, phase3: 6 },
    patientStories: [],
    faqs: [{ question: "What is a clinical trial?", answer: "Scientific study testing breakthrough prostate therapies." }],
    resources: [{ title: "NIH MedlinePlus", description: "Authoritative overview of Prostate Cancer.", linkText: "Visit NIH →", url: "https://medlineplus.gov" }],
  },
  epilepsy: {
    id: "epilepsy",
    name: "Epilepsy",
    category: "Neurology & Brain",
    categoryId: "neurology",
    description: "A neurological disorder marked by recurring seizures affecting millions worldwide.",
    shortStat: "50M people worldwide",
    activeTrialsCount: 47,
    regions: ["US", "UAE"],
    whatIsText: "Epilepsy is a neurological disorder marked by recurrent, unprovoked seizures caused by abnormal electrical activity in the brain.",
    keySymptomsOverview: "Recurrent seizures, Temporary confusion, Staring spells and more.",
    causesOverview: "Genetic mutations affecting ion channels; Structural brain abnormalities.",
    treatmentsOverview: "Anti-Seizure Medications (ASMs), Ketogenic Diet, VNS, RNS, CBD, Surgery.",
    symptomsList: [
      "Recurrent seizures",
      "Temporary confusion",
      "Staring spells",
      "Jerking movements",
      "Loss of awareness",
      "Fear or déjà vu",
    ],
    qualityOfLifeImpact: "Epilepsy significantly impacts daily life: driving restrictions, employment challenges, social stigma, and anxiety around seizure unpredictability are common. With good seizure control, most people lead full, active lives.",
    causesList: [
      "Genetic mutations affecting ion channels or neurotransmitter receptors",
      "Structural brain abnormalities (tumors, stroke, head injury)",
      "Autoimmune disorders (anti-NMDA receptor encephalitis)",
      "Infectious causes (meningitis, neurocysticercosis)",
    ],
    activeGlobalTrials: "39+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "Recurrent seizures", pct: 78 },
      { label: "Temporary confusion", pct: 62 },
      { label: "Staring spells", pct: 48 },
      { label: "Jerking movements", pct: 35 },
    ],
    treatmentOptions: [
      { number: 1, title: "Anti-Seizure Medications (ASMs)", description: "First-line treatment, levetiracetam, lamotrigine, valproate, lacosamide and 20+ others." },
      { number: 2, title: "Ketogenic Diet", description: "High-fat, low-carbohydrate diet particularly effective in drug-resistant pediatric epilepsy." },
      { number: 3, title: "Vagus Nerve Stimulation (VNS)", description: "Implantable device that reduces seizure frequency by stimulating the vagus nerve." },
      { number: 4, title: "Responsive Neurostimulation (RNS)", description: "Brain-implanted device that detects and responds to abnormal electrical activity." },
      { number: 5, title: "Epilepsy Surgery", description: "Resection of the seizure focus for suitable drug-resistant candidates, seizure-free in ~60%." },
      { number: 6, title: "Cannabidiol (Epidiolex)", description: "FDA-approved CBD medication for Dravet syndrome and Lennox-Gastaut syndrome." },
    ],
    trials: [
      {
        id: "epi-1",
        nctId: "NCT05716100",
        phase: "Phase III",
        title: "A Randomized Study of XEN1101 Versus Placebo in Focal-Onset Seizures (X-TOLE3)",
        sponsor: "Xenon Pharmaceuticals",
        description: "Phase III, Randomized, Double-Blind, Placebo-Controlled Study evaluating the safety, tolerability, and efficacy of XEN1101 as adjunctive therapy in focal-onset seizures.",
        duration: "26 weeks",
        location: "Los Angeles, CA",
        matchScore: 85,
      },
      {
        id: "epi-2",
        nctId: "NCT05667142",
        phase: "Phase III",
        title: "A Study to Evaluate XEN1101 as Adjunctive Therapy in Primary Generalized Tonic-Clonic Seizures (X-ACKT)",
        sponsor: "Xenon Pharmaceuticals",
        description: "A Phase 3 study evaluating XEN1101 added to existing anti-seizure medications in adults with primary generalized tonic-clonic seizures. Study medication is provided at no cost.",
        duration: "12 weeks",
        location: "Los Angeles, CA",
        matchScore: 87,
      },
    ],
    pipeline: { phase1: 8, phase2: 19, phase3: 12 },
    patientStories: [
      {
        quote: "“After years of failed medications, HEKMA matched me with a Phase III trial in 48 hours. I'm now 6 months seizure-free.”",
        name: "Ahmed K.",
        condition: "Epilepsy",
        region: "UAE",
        flag: "🇦🇪",
        status: "6 months seizure-free",
      },
    ],
    faqs: [
      { question: "What is a clinical trial?", answer: "A clinical trial is a research study conducted to evaluate the safety and effectiveness of new medical treatments." },
      { question: "Is participating in a clinical trial safe?", answer: "Yes, clinical trials follow strict ethical guidelines supervised by IRBs and health authorities." },
      { question: "What does it cost to participate?", answer: "Study-related medical care and investigational treatments are provided at no charge." },
      { question: "How long does a trial typically last?", answer: "Trial durations range from 12 to 26 weeks depending on study design." },
      { question: "Who can join a clinical trial?", answer: "Patients meeting specific criteria regarding seizure type, age, and medication history." },
    ],
    resources: [
      { title: "NIH MedlinePlus", description: "Authoritative overview of Epilepsy from the National Institutes of Health.", linkText: "Visit NIH →", url: "https://medlineplus.gov" },
    ],
  },
  "alzheimers-disease": {
    id: "alzheimers-disease",
    name: "Alzheimer's Disease",
    category: "Neurology & Brain",
    categoryId: "neurology",
    description: "A progressive neurologic disorder causing brain shrinkage and memory loss.",
    shortStat: "55M people globally",
    activeTrialsCount: 43,
    regions: ["US"],
    whatIsText: "Alzheimer's Disease is a progressive neurologic disorder that causes brain cells to waste away (atrophy) and die, resulting in memory loss and cognitive decline.",
    keySymptomsOverview: "Memory loss, confusion, difficulty performing familiar tasks.",
    causesOverview: "Amyloid plaque accumulation, tau tangles, genetic vulnerability.",
    treatmentsOverview: "Monoclonal antibody therapies, cholinesterase inhibitors, lifestyle care.",
    symptomsList: ["Memory loss", "Temporary confusion", "Difficulty concentrating", "Mood changes"],
    qualityOfLifeImpact: "Managing this condition with proper medical care and caregiver support can significantly improve quality of life.",
    causesList: ["Amyloid plaque accumulation", "Tau neurofibrillary tangles", "APOE-e4 genetic risk factor"],
    activeGlobalTrials: "21+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "Memory loss", pct: 78 },
      { label: "Confusion", pct: 62 },
      { label: "Disorientation", pct: 48 },
    ],
    treatmentOptions: [
      { number: 1, title: "Medical Management", description: "Anti-amyloid monoclonal antibodies and neuroprotective drugs." },
      { number: 2, title: "Lifestyle & Cognitive Care", description: "Cognitive stimulation and structured daily routines." },
      { number: 3, title: "Specialist Care", description: "Memory clinic and neurology follow-ups." },
    ],
    trials: [],
    pipeline: { phase1: 5, phase2: 10, phase3: 6 },
    patientStories: [],
    faqs: [{ question: "What is a clinical trial?", answer: "Research testing disease-modifying Alzheimer's drugs." }],
    resources: [{ title: "NIH MedlinePlus", description: "Authoritative overview of Alzheimer's Disease.", linkText: "Visit NIH →", url: "https://medlineplus.gov" }],
  },
  "parkinsons-disease": {
    id: "parkinsons-disease",
    name: "Parkinson's Disease",
    category: "Neurology & Brain",
    categoryId: "neurology",
    description: "A nervous system disorder affecting movement, causing tremors and stiffness.",
    shortStat: "10M people worldwide",
    activeTrialsCount: 26,
    regions: ["US"],
    whatIsText: "Parkinson's Disease is a progressive movement disorder caused by the loss of dopamine-producing brain cells.",
    keySymptomsOverview: "Tremor at rest, bradykinesia (slowness), muscle rigidity, balance impairment.",
    causesOverview: "Alpha-synuclein protein aggregation, dopamine depletion, genetic/environmental factors.",
    treatmentsOverview: "Levodopa/Carbidopa, Dopamine Agonists, Deep Brain Stimulation (DBS).",
    symptomsList: ["Tremors", "Muscle stiffness", "Slow movement", "Balance instability"],
    qualityOfLifeImpact: "Physical therapy, specialized movement care, and active trial participations help maintain mobility and independence.",
    causesList: ["Dopaminergic neuron loss", "Alpha-synuclein Lewy bodies", "Environmental toxin exposure"],
    activeGlobalTrials: "21+",
    symptomFrequencyPct: 78,
    trialImprovementRatePct: 68,
    avgTrialDuration: "14 mo",
    symptomBars: [
      { label: "Tremors", pct: 78 },
      { label: "Slowness of movement", pct: 62 },
      { label: "Stiffness", pct: 48 },
    ],
    treatmentOptions: [
      { number: 1, title: "Medical Management", description: "Dopaminergic replacement and novel disease-modifying agents." },
      { number: 2, title: "Physical & Occupational Therapy", description: "Targeted exercise programs for gait and balance." },
      { number: 3, title: "Specialist Care", description: "Movement disorder neurologist care." },
    ],
    trials: [],
    pipeline: { phase1: 5, phase2: 10, phase3: 6 },
    patientStories: [],
    faqs: [{ question: "What is a clinical trial?", answer: "Clinical research evaluating novel Parkinson's therapies." }],
    resources: [{ title: "NIH MedlinePlus", description: "Authoritative overview of Parkinson's Disease.", linkText: "Visit NIH →", url: "https://medlineplus.gov" }],
  },
};
