import React, { useState } from 'react';
import { UserRole } from '../types';
import { Stethoscope, HeartHandshake, ShieldCheck, Activity, Layers, AlertTriangle, CheckCircle2, User, X, Sparkles } from 'lucide-react';

interface GatekeeperProps {
  onSelectRole: (role: UserRole) => void;
}

export const Gatekeeper: React.FC<GatekeeperProps> = ({ onSelectRole }) => {
  const [showProConfirmation, setShowProConfirmation] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Abstract Background - Updated for Axonia Identity (Teal/Emerald/Slate) */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-emerald-600/30 rounded-full blur-[100px] animate-pulse-slow" />
         <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-5xl w-full z-10 animate-in fade-in zoom-in duration-500 flex flex-col min-h-[90vh] justify-center">
        
        {/* ANIMATED BRANDING HEADER */}
        <header className="text-center mb-16 relative">
          
          {/* Simulated GIF Logo via CSS Animation */}
          <div className="flex justify-center mb-6">
             <div className="relative w-24 h-24 flex items-center justify-center">
                {/* Outer rotating ring */}
                <div className="absolute inset-0 border-2 border-emerald-500/30 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-2 border-t-2 border-emerald-400 rounded-full animate-[spin_3s_linear_infinite]" />
                
                {/* Inner pulsing core */}
                <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-xl animate-pulse" />
                
                {/* Central Icon */}
                <Layers className="text-emerald-400 relative z-10 animate-float" size={48} />
             </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-emerald-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-sm">
            <Activity size={12} className="animate-pulse" /> Innovation in Health Tech
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-3 drop-shadow-2xl">
            Axonia <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Platform</span>
          </h1>
          
          <p className="text-slate-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
            Plataforma avanzada de soporte a la decisión clínica y gestión integral del paciente con espasticidad.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Professional Card */}
          <button 
            onClick={() => setShowProConfirmation(true)}
            className="group relative h-80 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 transition-all duration-500 hover:border-emerald-500/50 hover:shadow-[0_0_50px_rgba(16,185,129,0.15)] text-left backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
              <Stethoscope size={160} />
            </div>
            
            <div className="relative p-8 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300 border border-slate-700 group-hover:border-emerald-400">
                  <ShieldCheck size={28} />
                </div>
                <h2 className="text-3xl font-light text-white mb-2">Espacio <span className="font-bold">Profesional</span></h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs group-hover:text-slate-300 transition-colors">
                  Herramientas clínicas, calculadora de dosis validada y recursos de investigación.
                </p>
              </div>
              
              <div className="flex items-center gap-3 text-emerald-400 text-sm font-bold tracking-wide group-hover:text-white transition-colors uppercase">
                <span>Acceder</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </button>

          {/* Patient Card */}
          <button 
            onClick={() => onSelectRole('PATIENT')}
            className="group relative h-80 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_50px_rgba(59,130,246,0.15)] text-left backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12">
              <HeartHandshake size={160} />
            </div>
            
            <div className="relative p-8 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 border border-slate-700 group-hover:border-blue-400">
                  <HeartHandshake size={28} />
                </div>
                <h2 className="text-3xl font-light text-white mb-2">Espacio <span className="font-bold">Paciente</span></h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs group-hover:text-slate-300 transition-colors">
                  Guía de cuidados, apoyo familiar y asistencia inteligente Axonia.
                </p>
              </div>
              
              <div className="flex items-center gap-3 text-blue-400 text-sm font-bold tracking-wide group-hover:text-white transition-colors uppercase">
                <span>Entrar</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </button>
        </div>

        {/* PRO Access Link */}
        <div className="text-center mb-16">
          <button 
            onClick={() => onSelectRole('PRO_LANDING')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-indigo-500/30 bg-indigo-950/30 hover:bg-indigo-900/50 text-indigo-300 hover:text-indigo-200 transition-all text-xs font-bold tracking-wider uppercase group"
          >
            <Sparkles size={14} className="group-hover:text-amber-400 transition-colors" />
            Acceso Axonia PRO <span className="opacity-50 mx-1">|</span> Lista de Espera
          </button>
        </div>
        
        {/* LEGAL FOOTER */}
        <footer className="mt-auto text-center border-t border-slate-900 pt-8 pb-4">
          <div className="flex items-center justify-center gap-2 mb-3 opacity-60">
             <Layers size={16} className="text-emerald-500" />
             <span className="text-slate-300 font-bold text-sm">Axonia Platform</span>
          </div>
          
          <p className="text-slate-500 text-[11px] tracking-wide mb-2 max-w-2xl mx-auto">
             © 2026 Axonia Platform. Desarrollado de forma independiente para la innovación en salud pública. 
          </p>
          <p className="text-emerald-500/80 text-[11px] font-medium tracking-wide mb-2 uppercase">
             Avalado científicamente por la Sociedad Española de Rehabilitación Intervencionista (SETRI).
          </p>
          
          <div className="bg-slate-900/50 inline-block px-4 py-2 rounded-lg border border-slate-800 mt-2">
             <p className="text-slate-600 text-[10px] leading-tight max-w-lg mx-auto">
               <strong className="text-slate-500">AVISO DE RESPONSABILIDAD:</strong> Esta herramienta es un asistente de decisión clínica. 
               La dosificación final es responsabilidad exclusiva del médico prescriptor.
             </p>
          </div>
        </footer>
      </div>

      {/* MEDICAL DISCLAIMER MODAL */}
      {showProConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-emerald-500/20 w-full max-w-lg rounded-2xl p-8 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
             
             {/* Decorative Top Line */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600"></div>
             
             <button 
                onClick={() => setShowProConfirmation(false)}
                className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
             >
               <X size={20} />
             </button>

             <div className="flex items-center gap-3 mb-6 text-emerald-500">
               <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                 <AlertTriangle size={32} />
               </div>
               <h2 className="text-xl font-bold text-white leading-tight">Acceso Clínico<br/>Restringido</h2>
             </div>

             <div className="space-y-4 text-slate-300 text-sm leading-relaxed mb-8">
               <p>
                 Está a punto de acceder al entorno profesional de <strong>Axonia Platform</strong>. Este Sistema de Soporte a la Decisión Clínica (CDSS) está diseñado exclusivamente para personal médico cualificado.
               </p>
               <p className="p-4 bg-slate-950 rounded-lg border border-slate-800 text-xs">
                 <strong className="text-emerald-400 block mb-1 uppercase tracking-wide">Descargo de Responsabilidad:</strong>
                 Los algoritmos de cálculo son ayudas orientativas y nunca sustituyen el criterio clínico. El usuario asume toda la responsabilidad sobre el tratamiento final aplicado al paciente.
               </p>
             </div>

             <div className="flex flex-col gap-3">
               <button 
                  onClick={() => onSelectRole('PROFESSIONAL')}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-lg shadow-emerald-900/20"
               >
                 <CheckCircle2 size={18} />
                 Soy Profesional Sanitario
               </button>
               
               <button 
                  onClick={() => onSelectRole('PATIENT')}
                  className="w-full bg-transparent hover:bg-slate-800 text-slate-400 hover:text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-transparent hover:border-slate-700"
               >
                 <User size={18} />
                 Soy Paciente / Familiar
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};