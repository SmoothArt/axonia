import { TreatmentRecord } from '../types';
import { MUSCLES } from '../constants';

const STORAGE_KEY = 'setri_samd_patient_data';

export const saveTreatment = (record: TreatmentRecord): void => {
  try {
    const existing = getTreatments();
    const updated = [record, ...existing]; // Prepend new record
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Failed to save treatment", error);
  }
};

export const getTreatments = (): TreatmentRecord[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load treatments", error);
    return [];
  }
};

export const getTreatmentsByPatientId = (patientId: string): TreatmentRecord[] => {
  const all = getTreatments();
  // Filter and sort by date descending
  return all
    .filter(t => t.patientId.toLowerCase() === patientId.toLowerCase())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const clearData = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const generateCSV = (): string => {
  const treatments = getTreatments();
  const headers = [
    'ID_Paciente_Cifrado',
    'Fecha_Tratamiento',
    'Patrones_Tratados',
    'Músculos_Infiltrados',
    'Toxina_Utilizada',
    'Dosis_Total_U',
    'Volumen_Total_mL',
    'Escala_Ashworth_Pre',
    'Escala_Tardieu_Pre'
  ];

  const rows = treatments.map(t => {
    const muscles = Object.entries(t.doses)
      .filter(([_, dose]) => dose > 0)
      .map(([mId]) => mId)
      .join(';');
    
    return [
      t.patientId,
      new Date(t.date).toISOString().split('T')[0],
      t.patternId,
      muscles,
      t.toxinId,
      t.totalUnits,
      t.totalVolume.toFixed(2),
      t.ashworthScale || '',
      t.tardieuScale || ''
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
};

export const formatForGoogleSheets = (t: TreatmentRecord): string => {
  // Tab separated values for easy pasting
  const muscles = Object.entries(t.doses)
      .filter(([_, dose]) => dose > 0)
      .map(([mId]) => mId)
      .join('; ');

  return [
    t.patientId,
    new Date(t.date).toLocaleDateString(),
    t.patternId,
    muscles,
    t.toxinId,
    t.totalUnits,
    t.totalVolume.toFixed(2).replace('.', ','), // Excel/Sheets localized
    t.ashworthScale || '-',
    t.tardieuScale || '-'
  ].join('\t');
};
