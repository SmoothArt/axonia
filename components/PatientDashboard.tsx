import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Heart, FileText, MessageCircle, HelpCircle, Send, Users, Volume2, StopCircle, Sun, Moon, Scale, CheckCircle2, ExternalLink, Activity, Clock, TrendingUp, AlertCircle, Info, PlayCircle } from 'lucide-react';
import { getTreatments } from '../services/storageService';
import { TreatmentRecord, FAQ } from '../types';
import { ADVISORY_CONTENT, FAQS, ABOUT_CONTENT, AXONIER_DATA } from '../constants';

interface PatientDashboardProps {
  onBack: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({ onBack, isDark, toggleTheme }) => {
  const [activeTab, setActiveTab] = useState<'guide' | 'progress' | 'fiscal' | 'team' | 'chat'>('guide');
  const [history] = useState<TreatmentRecord[]>(getTreatments());
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Hola, soy Axonier, tu asistente clínico de Axonia Platform. Estoy aquí para resolver tus dudas sobre el tratamiento y la rehabilitación.\n\nRecuerda: Ante empeoramiento de síntomas o signos de alarma, contacte con su especialista." }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [speakingId, setSpeakingId] = useState<number | null>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = (text: string = chatInput) => {
    if (!text.trim()) return;
    
    // Add user message
    setChatMessages(prev => [...prev, { role: 'user', text: text }]);
    setChatInput('');

    // Logic for Axonier Response based on AXONIER_DATA
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let responseText = "";

      // 1. Check RED FLAGS (Priority High)
      const foundRedFlag = AXONIER_DATA.red_flags.keywords.find(k => lowerText.includes(k.toLowerCase()));
      
      if (foundRedFlag) {
        responseText = `⚠️ **ALERTA CLÍNICA DETECTADA**\n\n${AXONIER_DATA.red_flags.instruction}\n\n**Signos detectados:** Posible "${foundRedFlag}".\n\nPor favor, contacta con tu servicio médico de inmediato.`;
      } else {
        // 2. Check INTENTS or QUICK ACTIONS
        // Find if the text matches an intent example or a quick action label
        const matchedIntent = AXONIER_DATA.intents.find(intent => 
           intent.examples.some(ex => lowerText.includes(ex.toLowerCase())) ||
           intent.title.toLowerCase().includes(lowerText) ||
           AXONIER_DATA.quick_actions.find(qa => qa.intent === intent.id && qa.label.toLowerCase() === lowerText.toLowerCase())
        );

        if (matchedIntent) {
           const t = matchedIntent.response_template;
           responseText = `${t.intro}\n\n**Recomendaciones:**\n${t.recommendations.map(r => `• ${r}`).join('\n')}\n\n**Evolución esperada:**\n${t.expected_course}\n\n**Signos de alarma:**\n${t.red_flags.map(f => `• ${f}`).join('\n')}\n\n${t.closing}`;
        } else {
           // 3. Check FAQs (Keyword matching)
           const matchedFaq = AXONIER_DATA.faq_items.find(faq => 
             faq.question.toLowerCase().includes(lowerText) ||
             lowerText.includes(faq.short_answer.toLowerCase())
           );

           if (matchedFaq) {
              responseText = `**${matchedFaq.short_answer}**\n\n${matchedFaq.details.map(d => `• ${d}`).join('\n')}`;
           } else {
              // 4. Default Fallback
              responseText = `No estoy seguro de haber entendido tu consulta específica, pero aquí tienes información general de seguridad:\n\n${AXONIER_DATA.meta.banner_disclaimer}\n\n${AXONIER_DATA.meta.default_closing}`;
           }
        }
      }

      setChatMessages(prev => [...prev, { 
        role: 'bot', 
        text: responseText 
      }]);
    }, 1000);
  };

  const handleSpeak = (e: React.MouseEvent, text: string, id: number) => {
    e.stopPropagation(); // Prevent accordion toggle
    
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES'; // Spanish
    utterance.rate = 1.0;
    
    utterance.onend = () => {
      setSpeakingId(null);
    };

    window.speechSynthesis.speak(utterance);
    setSpeakingId(id);
  };

  const lastTreatment = history.length > 0 ? history[0] : null;

  // Mock Data for Progress
  const adherence = 85;
  const daysSince = lastTreatment ? Math.floor((new Date().getTime() - new Date(lastTreatment.date).getTime()) / (1000 * 3600 * 24)) : 0;
  
  let currentPhase = 1;
  if (daysSince >= 1 && daysSince <= 7) currentPhase = 2;
  if (daysSince > 7) currentPhase = 3;

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-100 font-sans transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full text-stone-500 dark:text-stone-400">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold text-emerald-800 dark:text-emerald-400 tracking-tight">Espacio Paciente</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse hidden md:block"></span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-500 hidden md:block">Axonia Platform activa</span>
            <button onClick={toggleTheme} className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors">
               {isDark ? <Sun className="text-amber-400" size={18} /> : <Moon className="text-stone-600" size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 pb-24">
        
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-stone-200/50 dark:bg-stone-900/50 p-1 rounded-xl mb-8 overflow-x-auto no-scrollbar">
          {[
            { id: 'guide', label: 'Mi Guía', icon: FileText },
            { id: 'progress', label: 'Ejercicios', icon: Activity },
            { id: 'fiscal', label: 'Fiscalidad', icon: Scale }, 
            { id: 'team', label: 'Equipo', icon: Users },
            { id: 'chat', label: 'Axonier', icon: MessageCircle },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[100px] flex items-center justify-center gap-2 py-3 text-sm font-medium rounded-lg transition-all ${
                activeTab === tab.id 
                ? 'bg-white dark:bg-stone-800 text-emerald-800 dark:text-emerald-400 shadow-sm' 
                : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* CONTENT: Mi Guía */}
        {activeTab === 'guide' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {lastTreatment ? (
              <div className="eco-panel p-6 rounded-2xl bg-white dark:bg-stone-900 shadow-sm border-l-4 border-emerald-500 dark:border-emerald-600">
                <h2 className="text-2xl font-serif text-emerald-900 dark:text-emerald-100 mb-4">Tu último tratamiento</h2>
                <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                  <div>
                    <span className="block text-stone-500 dark:text-stone-400 uppercase text-xs tracking-wider">Fecha</span>
                    <span className="font-medium text-lg text-stone-800 dark:text-white">{new Date(lastTreatment.date).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="block text-stone-500 dark:text-stone-400 uppercase text-xs tracking-wider">Próxima Revisión</span>
                    <span className="font-medium text-lg text-emerald-600 dark:text-emerald-400">
                      {new Date(lastTreatment.nextReviewDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="bg-emerald-50/50 dark:bg-emerald-900/20 p-4 rounded-xl">
                  <h3 className="font-medium text-emerald-800 dark:text-emerald-300 mb-2">Recomendaciones Activas</h3>
                  <ul className="list-disc list-inside text-stone-600 dark:text-stone-300 space-y-1 text-sm">
                    <li>Mantén la zona limpia y seca.</li>
                    <li>Realiza movimientos suaves con la mano.</li>
                    <li>Hidrátate bien durante las próximas 48h.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-white dark:bg-stone-900 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700">
                <FileText className="mx-auto text-stone-300 dark:text-stone-600 mb-4" size={48} />
                <p className="text-stone-500 dark:text-stone-400">No hay tratamientos registrados aún en este dispositivo.</p>
              </div>
            )}

            <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 shadow-sm border border-stone-100 dark:border-stone-800">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-serif text-stone-800 dark:text-white mb-2 flex items-center justify-center gap-2">
                  <HelpCircle size={24} className="text-emerald-500" /> 
                  Información para Pacientes
                </h2>
                <p className="text-stone-500 dark:text-stone-400 mb-4">Información clínica fiable basada en evidencia.</p>
                <button 
                  onClick={() => setActiveTab('chat')}
                  className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
                >
                  <MessageCircle size={16} /> Preguntar a Axonier
                </button>
              </div>

              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <details key={idx} className="group overflow-hidden rounded-xl border border-stone-200 dark:border-stone-700 transition-colors">
                    <summary className="flex justify-between items-center p-4 cursor-pointer list-none bg-stone-50 dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-750 transition-colors">
                      <div className="flex items-center gap-4">
                         <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-stone-700 text-emerald-700 dark:text-emerald-400 font-bold text-sm shrink-0 shadow-sm border border-stone-200 dark:border-stone-600">
                           {idx + 1}
                         </span>
                         <span className="font-medium text-base md:text-lg text-stone-800 dark:text-stone-100">{faq.question}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                         <button 
                           onClick={(e) => handleSpeak(e, `${faq.question}. ${faq.answer}`, idx)}
                           className="p-2 text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-full transition-colors shrink-0"
                           title="Escuchar"
                         >
                           {speakingId === idx ? <StopCircle size={20} className="animate-pulse text-rose-500" /> : <Volume2 size={20} />}
                         </button>
                      </div>
                    </summary>
                    <div className="p-6 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border-t border-stone-100 dark:border-stone-800 leading-relaxed relative">
                      <p className="pr-8">{faq.answer}</p>
                      {faq.ref && (
                        <span className="absolute bottom-2 right-4 text-xs text-stone-400 dark:text-stone-600 font-mono opacity-80">
                          {faq.ref}
                        </span>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTENT: Exercise Progress (Seguimiento) */}
        {activeTab === 'progress' && (
          <div className="space-y-6 animate-in fade-in duration-300">
             
             {/* Stats Overview */}
             <div className="grid grid-cols-3 gap-3 md:gap-4">
               <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-100 dark:border-stone-800 shadow-sm text-center">
                  <div className="flex justify-center text-emerald-500 mb-2"><CheckCircle2 size={24} /></div>
                  <div className="text-2xl font-bold text-stone-800 dark:text-white">12</div>
                  <div className="text-[10px] uppercase text-stone-500 tracking-wider">Ejercicios</div>
               </div>
               <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-100 dark:border-stone-800 shadow-sm text-center">
                  <div className="flex justify-center text-blue-500 mb-2"><Clock size={24} /></div>
                  <div className="text-2xl font-bold text-stone-800 dark:text-white">15m</div>
                  <div className="text-[10px] uppercase text-stone-500 tracking-wider">Diarios</div>
               </div>
               <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-100 dark:border-stone-800 shadow-sm text-center">
                  <div className="flex justify-center text-amber-500 mb-2"><TrendingUp size={24} /></div>
                  <div className="text-2xl font-bold text-stone-800 dark:text-white">{adherence}%</div>
                  <div className="text-[10px] uppercase text-stone-500 tracking-wider">Adherencia</div>
               </div>
             </div>

             {/* Clinical Note - Safety */}
             <div className="bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-500 p-4 rounded-r-xl flex gap-3">
               <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={20} />
               <p className="text-sm text-amber-800 dark:text-amber-200">
                 <strong>Nota Clínica:</strong> Realice los ejercicios de forma lenta y controlada. Si aparece dolor intenso o inusual, detenga la actividad y consulte con su profesional.
               </p>
             </div>

             {/* Phases Timeline */}
             <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 border border-stone-100 dark:border-stone-800 shadow-sm">
                <h3 className="font-serif text-lg text-stone-800 dark:text-white mb-6">Fases Post-Infiltración</h3>
                
                <div className="relative space-y-8 pl-8 before:absolute before:left-3.5 before:top-2 before:h-[85%] before:w-0.5 before:bg-stone-200 dark:before:bg-stone-700">
                   {/* Phase 1 */}
                   <div className={`relative ${currentPhase === 1 ? 'opacity-100' : 'opacity-50'}`}>
                      <div className={`absolute -left-[39px] w-8 h-8 rounded-full flex items-center justify-center border-4 ${currentPhase === 1 ? 'bg-emerald-500 border-white dark:border-stone-900 text-white' : 'bg-stone-200 dark:bg-stone-800 border-white dark:border-stone-900 text-stone-500'}`}>
                         1
                      </div>
                      <h4 className="font-bold text-stone-800 dark:text-white">Primeras 24 Horas</h4>
                      <p className="text-sm text-stone-500 dark:text-stone-400 mb-2">Reposo relativo y movilización suave.</p>
                      {currentPhase === 1 && (
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg text-xs text-emerald-800 dark:text-emerald-300 inline-block">
                           Fase Activa
                        </div>
                      )}
                   </div>

                   {/* Phase 2 */}
                   <div className={`relative ${currentPhase === 2 ? 'opacity-100' : 'opacity-50'}`}>
                      <div className={`absolute -left-[39px] w-8 h-8 rounded-full flex items-center justify-center border-4 ${currentPhase === 2 ? 'bg-emerald-500 border-white dark:border-stone-900 text-white' : 'bg-stone-200 dark:bg-stone-800 border-white dark:border-stone-900 text-stone-500'}`}>
                         2
                      </div>
                      <h4 className="font-bold text-stone-800 dark:text-white">Días 2 – 7</h4>
                      <p className="text-sm text-stone-500 dark:text-stone-400 mb-2">Inicio de estiramientos pasivos progresivos.</p>
                      {currentPhase === 2 && (
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg text-xs text-emerald-800 dark:text-emerald-300 inline-block">
                           Fase Activa
                        </div>
                      )}
                   </div>

                   {/* Phase 3 */}
                   <div className={`relative ${currentPhase === 3 ? 'opacity-100' : 'opacity-50'}`}>
                      <div className={`absolute -left-[39px] w-8 h-8 rounded-full flex items-center justify-center border-4 ${currentPhase === 3 ? 'bg-emerald-500 border-white dark:border-stone-900 text-white' : 'bg-stone-200 dark:bg-stone-800 border-white dark:border-stone-900 text-stone-500'}`}>
                         3
                      </div>
                      <h4 className="font-bold text-stone-800 dark:text-white">Semana 2 en adelante</h4>
                      <p className="text-sm text-stone-500 dark:text-stone-400 mb-2">Trabajo activo y funcional intenso.</p>
                      {currentPhase === 3 && (
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg text-xs text-emerald-800 dark:text-emerald-300 inline-block">
                           Fase Activa
                        </div>
                      )}
                   </div>
                </div>
             </div>

             {/* Exercise List Teaser */}
             <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-between hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-500 group-hover:text-emerald-500 transition-colors">
                      <PlayCircle size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-stone-800 dark:text-white">Rutina de Muñeca y Dedos</h4>
                      <p className="text-xs text-stone-500">12 minutos • Baja Intensidad</p>
                   </div>
                </div>
                <div className="text-emerald-600 text-xs font-bold uppercase tracking-wider">
                   Iniciar
                </div>
             </div>

          </div>
        )}

        {/* CONTENT: Fiscalidad (Gestión Familiar) - New Implementation */}
        {activeTab === 'fiscal' && (
          <div className="animate-in fade-in duration-300 space-y-6">
            
            {/* Header Card - Family Optimization */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl p-8 border border-stone-100 dark:border-stone-800 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                   <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-700 dark:text-emerald-400">
                      <Users size={24} />
                   </div>
                   <h2 className="text-2xl font-serif text-stone-800 dark:text-white">{ADVISORY_CONTENT.title}</h2>
                </div>
                <p className="text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
                   {ADVISORY_CONTENT.intro}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                     <CheckCircle2 className="text-emerald-500 mt-0.5 shrink-0" size={18} />
                     <p className="text-sm text-stone-600 dark:text-stone-400">Deducción por cónyuge no separado con discapacidad.</p>
                  </div>
                  <div className="flex items-start gap-3">
                     <CheckCircle2 className="text-emerald-500 mt-0.5 shrink-0" size={18} />
                     <p className="text-sm text-stone-600 dark:text-stone-400">Compatibilidad con ayudas autonómicas por movilidad reducida.</p>
                  </div>
                </div>
            </div>

            {/* Modelo 143 Card - Professional High Contrast */}
            <div className="glass-panel-dark rounded-2xl p-1 bg-gradient-to-br from-stone-800 to-stone-900 dark:from-stone-900 dark:to-stone-950 border border-stone-700 shadow-xl overflow-hidden relative">
               <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none"></div>
               <div className="p-8 relative z-10">
                  <div className="flex items-center gap-3 mb-4 text-emerald-400">
                     <Scale size={20} />
                     <h3 className="font-bold text-sm uppercase tracking-widest">Ayuda Administrativa</h3>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-white mb-2">Modelo 143: Abono Anticipado</h2>
                  <p className="text-stone-300 text-sm mb-6">
                     Deducción por familiares con discapacidad a cargo (1.200€ anuales).
                  </p>

                  <div className="bg-stone-800/50 rounded-lg p-4 mb-6 flex justify-between items-center border border-stone-700">
                     <span className="text-stone-400 text-sm font-medium">Cuantía:</span>
                     <span className="text-emerald-400 font-bold text-xl">100€ / mes</span>
                  </div>

                  <a 
                     href="https://sede.agenciatributaria.gob.es/Sede/search.html?q=Modelo+143&pscroll=200" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="block w-full text-center bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white font-medium py-3 rounded-lg shadow-lg shadow-emerald-900/30 transition-all transform hover:translate-y-[-1px] flex items-center justify-center gap-2"
                  >
                     Tramitar en Sede Electrónica (AEAT) <ExternalLink size={16} />
                  </a>
                  
                  <p className="text-[10px] text-stone-500 text-center mt-4">
                     Enlace externo a la Sede Electrónica de la AEAT para la solicitud del abono anticipado.
                  </p>
               </div>
            </div>

            {/* Other Advisory Points */}
            <div className="grid md:grid-cols-2 gap-4">
              {ADVISORY_CONTENT.points.filter(p => p.title !== "Beneficios Fiscales e IRPF").map((point, idx) => (
                <div key={idx} className="bg-white dark:bg-stone-900 p-6 rounded-xl border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="bg-stone-100 dark:bg-stone-800 p-3 rounded-xl text-stone-600 dark:text-stone-400 font-bold shrink-0">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-stone-800 dark:text-white text-lg mb-2">{point.title}</h3>
                      <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-sm">{point.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        )}

        {/* CONTENT: Team (Equipo) */}
        {activeTab === 'team' && (
          <div className="animate-in fade-in duration-300 space-y-6">
             <div className="bg-white dark:bg-stone-900 p-8 rounded-2xl border border-stone-200 dark:border-stone-800">
               <h2 className="text-2xl font-serif text-emerald-900 dark:text-emerald-100 mb-4">¿Quiénes somos?</h2>
               <p className="text-stone-600 dark:text-stone-300 leading-relaxed mb-6">{ABOUT_CONTENT.vision}</p>
               <h3 className="font-semibold text-emerald-800 dark:text-emerald-200 mb-3">Nuestros Valores</h3>
               <div className="grid grid-cols-2 gap-3">
                 {ABOUT_CONTENT.values.map((v, i) => (
                   <div key={i} className="flex items-center gap-2 text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-stone-800 p-2 rounded-lg">
                     <Users size={16} className="text-emerald-500" /> {v}
                   </div>
                 ))}
               </div>
             </div>
             
             <div className="text-center text-xs text-stone-400 mt-8">
               <p>Proyecto avalado por la Sociedad Española de Rehabilitación Intervencionista (SETRI)</p>
             </div>
          </div>
        )}

        {/* CONTENT: Chat (Axonier) */}
        {activeTab === 'chat' && (
          <div className="animate-in fade-in duration-300 h-[70vh] flex flex-col bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 overflow-hidden relative">
            
            {/* Disclaimer Banner */}
            <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-100 dark:border-amber-800/30 p-2 text-center">
               <p className="text-[10px] md:text-xs font-medium text-amber-800 dark:text-amber-200 flex items-center justify-center gap-2">
                 <AlertCircle size={12} />
                 {AXONIER_DATA.meta.banner_disclaimer}
               </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50 dark:bg-stone-950/50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user' 
                    ? 'bg-emerald-600 text-white rounded-tr-none' 
                    : 'bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            
            {/* Quick Actions (Dynamic based on AXONIER_DATA) */}
            <div className="p-2 bg-stone-50 dark:bg-stone-900/50 overflow-x-auto no-scrollbar flex gap-2 border-t border-stone-100 dark:border-stone-800">
               {AXONIER_DATA.quick_actions.map((action) => (
                 <button 
                   key={action.id}
                   onClick={() => handleSendMessage(action.label)}
                   className="whitespace-nowrap px-3 py-1.5 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full text-xs text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                 >
                   {action.label}
                 </button>
               ))}
            </div>

            <div className="p-3 bg-white dark:bg-stone-900 border-t border-stone-100 dark:border-stone-800 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu duda a Axonier..."
                className="flex-1 bg-stone-100 dark:bg-stone-800 border-0 rounded-full px-4 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none text-stone-800 dark:text-white placeholder-stone-400"
              />
              <button 
                onClick={() => handleSendMessage()}
                className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};