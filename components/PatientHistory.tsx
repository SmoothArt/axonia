import React, { useState, useMemo } from 'react';
import { ArrowLeft, Download, Search, Copy, Database, Calendar, Activity } from 'lucide-react';
import { getTreatments, generateCSV, formatForGoogleSheets } from '../services/storageService';

interface PatientHistoryProps {
  onBack: () => void;
}

export const PatientHistory: React.FC<PatientHistoryProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const treatments = useMemo(() => getTreatments(), []);

  const filteredTreatments = useMemo(() => {
    if (!searchTerm) return treatments;
    return treatments.filter(t => 
      t.patientId.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [treatments, searchTerm]);

  // Group by patient for statistics
  const uniquePatients = new Set(treatments.map(t => t.patientId)).size;

  const handleExportCSV = () => {
    const csv = generateCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SETRI_DB_Export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleCopyToClipboard = (record: any) => {
    const text = formatForGoogleSheets(record);
    navigator.clipboard.writeText(text);
    alert("Fila copiada al portapapeles. Use Ctrl+V en Google Sheets.");
  };

  // Evolution Chart Data (Simple inline visual for selected patient)
  const patientEvolution = useMemo(() => {
    if (!searchTerm) return null;
    // Get last 5 treatments for this patient
    const patientTreatments = treatments
      .filter(t => t.patientId.toLowerCase() === searchTerm.toLowerCase())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) // Ascending for chart
      .slice(-5);
    
    if (patientTreatments.length === 0) return null;
    return patientTreatments;
  }, [treatments, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 pt-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-3xl font-light text-indigo-100">
              Historial de <span className="font-bold">Seguimiento</span>
            </h1>
          </div>
          <div className="flex gap-4">
             <div className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-800 text-sm">
                <span className="text-slate-400 block text-xs uppercase">Pacientes</span>
                <span className="font-mono text-xl text-white">{uniquePatients}</span>
             </div>
             <div className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-800 text-sm">
                <span className="text-slate-400 block text-xs uppercase">Registros</span>
                <span className="font-mono text-xl text-white">{treatments.length}</span>
             </div>
          </div>
        </div>

        {/* Controls */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar por ID de Paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <Search className="absolute left-4 top-4.5 text-slate-500" size={20} />
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 bg-emerald-700/50 hover:bg-emerald-600/50 border border-emerald-600/50 text-emerald-100 rounded-xl px-6 py-4 transition-all"
          >
            <Database size={20} />
            Exportar Base de Datos para Estudio (CSV)
          </button>
        </div>

        {/* Evolution Timeline Card */}
        {patientEvolution && patientEvolution.length > 0 && (
          <div className="glass-panel p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-2">
            <h3 className="text-lg font-medium text-indigo-200 mb-6 flex items-center gap-2">
              <Activity size={18} /> Evolución del Paciente: {searchTerm}
            </h3>
            <div className="h-48 flex items-end justify-around gap-2 px-4 border-b border-slate-700 pb-2">
              {patientEvolution.map((t, i) => {
                const maxUnits = Math.max(...patientEvolution.map(p => p.totalUnits));
                const heightPct = maxUnits > 0 ? (t.totalUnits / maxUnits) * 80 : 0; // max 80% height
                return (
                  <div key={t.id} className="flex flex-col items-center gap-2 group w-full">
                    <div 
                      className="w-full max-w-[60px] bg-indigo-500/50 rounded-t-sm hover:bg-indigo-400 transition-all relative group-hover:shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                      style={{ height: `${heightPct}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">
                        {t.totalUnits} U
                      </div>
                    </div>
                    <span className="text-xs text-slate-400">{new Date(t.date).toLocaleDateString(undefined, {month:'short', day:'numeric'})}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-xs text-slate-500 mt-4">Dosis Totales (U) - Últimas 5 sesiones</p>
          </div>
        )}

        {/* Table */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-900/50 text-slate-200 uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-6 py-4">Fecha</th>
                  <th className="px-6 py-4">ID Paciente</th>
                  <th className="px-6 py-4">Tratamiento</th>
                  <th className="px-6 py-4 text-right">Dosis Total</th>
                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredTreatments.length > 0 ? (
                  filteredTreatments.map(record => (
                    <tr key={record.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-300">
                        {new Date(record.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-medium text-white">
                        {record.patientId}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-300">{record.patternId.replace('+', ' + ')}</div>
                        <div className="text-xs opacity-60">{record.toxinId} ({record.dilution}ml)</div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-indigo-300">
                        {record.totalUnits} U
                      </td>
                      <td className="px-6 py-4 flex justify-center gap-3">
                         <button 
                          onClick={() => handleCopyToClipboard(record)}
                          className="p-2 hover:bg-slate-700 rounded-lg text-emerald-400 transition-colors"
                          title="Copiar fila para Google Sheets"
                        >
                          <Copy size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      No se encontraron registros.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};