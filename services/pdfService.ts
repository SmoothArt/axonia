import { jsPDF } from 'jspdf';
import { TreatmentRecord, Toxin, Pattern, Muscle } from '../types';
import { MUSCLES, FAQS } from '../constants';

export const generateReport = (
  record: TreatmentRecord, 
  pattern: Pattern, 
  toxin: Toxin,
  userName: string = "______________________"
) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPos = 20;

  // --- HELPER FUNCTIONS ---
  const centerText = (text: string, y: number) => {
    doc.text(text, pageWidth / 2, y, { align: 'center' });
  };

  const drawFooter = () => {
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Aviso Legal: Esta guía de tratamiento está basada en la valoración clínica realizada el ${new Date(record.date).toLocaleDateString()}.`,
      pageWidth / 2,
      pageHeight - 15,
      { align: 'center' }
    );
    doc.text("Axonia Platform Clinical SaMD - Documento de uso médico y personal", pageWidth / 2, pageHeight - 10, { align: 'center' });
  };

  // --- PAGE 1: Guía de Cuidados (Patient Centric) ---
  
  // Header Page 1
  doc.setFontSize(18);
  doc.setTextColor(30, 58, 138); // Surgical Blue
  doc.text("Axonia Platform", 20, yPos);
  
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Fecha: ${new Date(record.date).toLocaleDateString()}`, 150, yPos);
  yPos += 6;
  doc.text(`ID Paciente: ${record.patientId || userName}`, 150, yPos);
  
  yPos += 20;

  // Title
  doc.setFontSize(22);
  doc.setTextColor(40, 90, 60); // Sage Green dark
  centerText("Mi Guía de Cuidados", yPos);
  yPos += 20;

  // Recommendations Block
  doc.setFillColor(240, 253, 244); // Light Green bg
  doc.rect(15, yPos, pageWidth - 30, 70, 'F');
  yPos += 15;
  
  doc.setFontSize(16);
  doc.setTextColor(22, 101, 52); // Green 800
  doc.text("Recomendaciones Post-Infiltración", 25, yPos);
  yPos += 15;

  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  const recommendations = [
    "• No masajear la zona tratada durante 24 horas.",
    "• Vigilar signos de alarma (debilidad excesiva, dificultad respiratoria).",
    "• Uso de férula según pauta médica indicada.",
    "• Movilización suave permitida sin resistencia."
  ];

  recommendations.forEach(rec => {
    doc.text(rec, 25, yPos);
    yPos += 10;
  });

  yPos += 30;

  // FAQs Block
  doc.setFontSize(16);
  doc.setTextColor(30, 58, 138);
  doc.text("Preguntas Frecuentes", 20, yPos);
  yPos += 10;

  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);
  
  FAQS.forEach(faq => {
    if (yPos > pageHeight - 40) {
       doc.addPage();
       yPos = 20;
    }
    doc.setFont("helvetica", "bold");
    doc.text(faq.question, 20, yPos);
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const splitAnswer = doc.splitTextToSize(faq.answer, pageWidth - 40);
    doc.text(splitAnswer, 20, yPos);
    yPos += (splitAnswer.length * 6) + 6;
  });

  drawFooter();

  // --- PAGE 2: Resumen Técnico (Technical) ---
  doc.addPage();
  yPos = 20;

  // Header Page 2
  doc.setFontSize(18);
  doc.setTextColor(30, 58, 138);
  centerText("Resumen Clínico - Infiltración", yPos);
  yPos += 20;

  // Summary Box
  doc.setDrawColor(200, 200, 200);
  doc.setFillColor(250, 250, 250);
  doc.rect(20, yPos, pageWidth - 40, 45, 'FD'); // Made slightly taller for Scales
  
  const boxY = yPos + 10;
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  
  // Row 1
  doc.setFont("helvetica", "bold");
  doc.text("ID Paciente:", 25, boxY);
  doc.setFont("helvetica", "normal");
  doc.text(record.patientId || "Anónimo", 60, boxY);

  doc.setFont("helvetica", "bold");
  doc.text("Fármaco:", 120, boxY);
  doc.setFont("helvetica", "normal");
  doc.text(toxin.name, 150, boxY);
  
  // Row 2
  doc.setFont("helvetica", "bold");
  doc.text("Volumen Total:", 25, boxY + 10);
  doc.setFont("helvetica", "normal");
  doc.text(`${record.totalVolume.toFixed(2)} mL`, 60, boxY + 10);
  
  doc.setFont("helvetica", "bold");
  doc.text("Unidades Totales:", 120, boxY + 10);
  doc.setFont("helvetica", "normal");
  doc.text(`${record.totalUnits} U`, 160, boxY + 10);

  // Row 3 (Scales)
  if (record.ashworthScale !== undefined || record.tardieuScale !== undefined) {
    doc.setFont("helvetica", "bold");
    doc.text("Escalas:", 25, boxY + 20);
    doc.setFont("helvetica", "normal");
    let scaleText = "";
    if (record.ashworthScale !== undefined) scaleText += `MTS: ${record.ashworthScale}  `;
    if (record.tardieuScale !== undefined) scaleText += `Tardieu: ${record.tardieuScale}`;
    doc.text(scaleText, 60, boxY + 20);
  }

  yPos += 60;

  // Detailed Table
  doc.setFillColor(30, 58, 138); // Blue header
  doc.rect(20, yPos, pageWidth - 40, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text("Músculo Infiltrado", 25, yPos + 7);
  doc.text("Dosis (U)", 110, yPos + 7);
  doc.text("Volumen (mL)", 150, yPos + 7);
  
  yPos += 10;
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "normal");

  Object.entries(record.doses).forEach(([muscleId, dose]) => {
    if (dose > 0) {
      const muscle = MUSCLES[muscleId];
      const vol = dose / (100 / record.dilution);
      
      doc.setFillColor(245, 245, 245);
      if (yPos % 20 === 0) doc.rect(20, yPos, pageWidth - 40, 8, 'F'); // Zebra striping ish
      
      doc.text(`${muscle.name} (${muscle.id})`, 25, yPos + 6);
      doc.text(`${dose.toString()}`, 110, yPos + 6);
      doc.text(`${vol.toFixed(2)}`, 150, yPos + 6);
      
      doc.line(20, yPos + 8, pageWidth - 20, yPos + 8); // bottom line
      yPos += 8;
    }
  });

  // --- SYRINGE LOADING PLAN (ENFERMERÍA) ---
  if (record.syringePlan && record.syringePlan.length > 0) {
    yPos += 15;
    
    // Check space
    if (yPos > pageHeight - 60) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFillColor(16, 185, 129); // Emerald header
    doc.rect(20, yPos, pageWidth - 40, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.text("Plan de Carga de Jeringas (Enfermería)", 25, yPos + 7);
    
    yPos += 15;
    doc.setTextColor(0, 0, 0);

    record.syringePlan.forEach(syringe => {
       // Box for syringe
       doc.setDrawColor(16, 185, 129);
       doc.setLineWidth(0.5);
       doc.roundedRect(20, yPos, pageWidth - 40, 25, 3, 3);
       
       // Syringe # ID
       doc.setFont("helvetica", "bold");
       doc.setFontSize(14);
       doc.setTextColor(16, 185, 129);
       doc.text(`Jeringa ${syringe.id}`, 25, yPos + 10);
       
       // Volume
       doc.setFontSize(12);
       doc.setTextColor(0,0,0);
       doc.text(`${syringe.volume.toFixed(2)} mL`, pageWidth - 45, yPos + 10, { align: 'right' });

       // Contents
       doc.setFontSize(10);
       doc.setFont("helvetica", "normal");
       const contentsStr = syringe.contents
         .map(c => `${c.muscleId}: ${c.volume.toFixed(2)}mL (${c.units}U)`)
         .join('  +  ');
       
       doc.text(`Cargar: ${contentsStr}`, 25, yPos + 18);
       
       yPos += 30;
       
       if (yPos > pageHeight - 40) {
         doc.addPage();
         yPos = 20;
       }
    });
  }

  drawFooter();

  // Smart Naming Logic
  const dateStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  let filename = "";
  
  if (record.patientId && record.patientId.trim() !== "") {
      // Sanitize ID for filename safe characters
      const safeId = record.patientId.replace(/[^a-z0-9]/gi, '_');
      filename = `Tratamiento_${safeId}_Axonia.pdf`;
  } else {
      filename = `Plan_Tratamiento_Axonia_${dateStr}.pdf`;
  }
  
  doc.save(filename);
};