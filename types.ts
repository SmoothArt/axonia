
export type UserRole = 'GATEKEEPER' | 'PROFESSIONAL' | 'PATIENT' | 'PRO_LANDING';

export interface Muscle {
  id: string;
  name: string;
  minDose: number; // Botox/Xeomin standard
  maxDose: number; // Botox/Xeomin standard
  dysportMin?: number; // Dysport specific (approx 2.5x-3x)
  dysportMax?: number; // Dysport specific
  description: string;
  ultrasoundTarget?: string;
}

export interface Pattern {
  id: string;
  name: string;
  description: string;
  muscles: string[]; // IDs of muscles
  imagePlaceholder: string;
}

export interface Toxin {
  id: string;
  name: string;
  unitsPerVial: number;
  maxTotalDose: number;
}

export interface SyringeLoad {
  id: number;
  muscles: string[]; // List of muscle IDs in this syringe
  volume: number; // Total volume in this syringe
  units: number; // Total units in this syringe
  contents: { muscleId: string; volume: number; units: number }[]; // Breakdown
}

export interface TreatmentRecord {
  id: string;
  patientId: string; // Mandatory for longitudinal tracking
  date: string;
  toxinId: string;
  dilution: number;
  patternId: string; 
  doses: Record<string, number>; // muscleId -> units
  totalUnits: number;
  totalVolume: number;
  nextReviewDate: string;
  ashworthScale?: string; // Changed to string to support "1+"
  tardieuScale?: number; // 0-4
  syringePlan?: SyringeLoad[]; // Persist the loading plan
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'clinical' | 'admin' | 'emergency';
  ref?: string; // Bibliographic reference ID (e.g., "[1]")
}
