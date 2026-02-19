import React, { useState } from 'react';
import { ArrowLeft, Construction, Calculator, GraduationCap, Ruler, Lock, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface ProLandingProps {
  onBack: () => void;
}

export const ProLanding: React.FC<ProLandingProps> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) setJoined(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden relative selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
      
      {/* Background Elements - Premium Emerald/Blue Theme */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[100px]" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <nav className="relative z-50 p-6">
        <button onClick={onBack} className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors font-medium text-sm">
          <ArrowLeft size={18} /> Volver a Inicio
        </button>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        
        <div className="max-w-4xl w-full text-center space-y-12 animate-in fade-in zoom-in duration-700">
          
          {/* Brand Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
             <Sparkles size={12} /> Axonia Platform Pro
          </div>

          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Construyendo el <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400">Futuro Clínico</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
              Estamos desarrollando la suite definitiva para la gestión de espasticidad. <br/>Únete a la lista de espera para obtener acceso anticipado y ventajas exclusivas.
            </p>
          </div>

          {/* Under Construction Visual */}
          <div className="flex justify-center my-8">
             <div className="relative">
                <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full animate-pulse"></div>
                <div className="relative bg-slate-900 border border-slate-700 p-4 rounded-2xl flex items-center gap-3 shadow-2xl">
                   <Construction className="text-amber-400" size={24} />
                   <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">Under Construction</span>
                </div>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
            
            {/* Waitlist Form */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl text-left shadow-2xl">
                {!joined ? (
                  <>
                    <h3 className="text-white font-bold text-xl mb-2">Lista de Espera 2026</h3>
                    <p className="text-slate-400 text-sm mb-6">Sé el primero en acceder a las herramientas premium.</p>
                    <form onSubmit={handleJoin} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Profesional</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="doctor@hospital.com"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                        />
                      </div>
                      <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                         Unirme a la Lista <Send size={16} />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-8">
                     <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 size={32} />
                     </div>
                     <h3 className="text-white font-bold text-xl mb-2">¡Estás dentro!</h3>
                     <p className="text-slate-400 text-sm">Te notificaremos cuando el acceso PRO esté disponible.</p>
                  </div>
                )}
            </div>

            {/* Feature Teaser */}
            <div className="space-y-4 text-left">
                <h3 className="text-slate-300 font-bold text-sm uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">
                   Ventajas que se vienen
                </h3>
                
                {[
                  { icon: Calculator, title: "Algoritmos Predictivos", desc: "Cálculo de dosis basado en IA y datos antropométricos." },
                  { icon: Ruler, title: "Goniometría Digital", desc: "Medición de ángulos en tiempo real mediante cámara." },
                  { icon: GraduationCap, title: "Academia Axonia", desc: "Formación certificada en técnicas de infiltración." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/50 hover:bg-slate-800/60 transition-colors">
                     <div className="p-3 bg-slate-800 rounded-xl text-emerald-400 h-fit">
                        <item.icon size={20} />
                     </div>
                     <div>
                        <h4 className="text-white font-bold text-base">{item.title}</h4>
                        <p className="text-slate-400 text-sm mt-1 leading-relaxed">{item.desc}</p>
                     </div>
                  </div>
                ))}
            </div>

          </div>

          <div className="flex items-center justify-center gap-2 text-slate-600 text-xs pt-8">
            <Lock size={12} />
            <span>Datos protegidos y encriptados. Sin spam.</span>
          </div>

        </div>
      </main>
    </div>
  );
};