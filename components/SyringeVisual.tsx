import React from 'react';
import { SyringeLoad, Toxin } from '../types';
import { Syringe, Package } from 'lucide-react';

interface SyringeVisualProps {
  syringePlan: SyringeLoad[];
  capacityPerSyringe?: number; // Default 1.0 mL per syringe
  totalUnits: number;
  toxin: Toxin;
}

export const SyringeVisual: React.FC<SyringeVisualProps> = ({ syringePlan, capacityPerSyringe = 1.0, totalUnits, toxin }) => {
  const vialsNeeded = Math.ceil(totalUnits / toxin.unitsPerVial);

  return (
    <div className="w-full">
      {/* Vials Calculation */}
      <div className="flex justify-center mb-6">
         <div className="inline-flex items-center gap-3 bg-slate-800/60 rounded-xl px-4 py-2 border border-slate-600/50">
            <div className="bg-slate-700 p-2 rounded-lg text-emerald-400">
               <Package size={20} />
            </div>
            <div className="text-left">
               <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Viales Requeridos</p>
               <p className="text-white text-sm font-medium">
                  <span className="text-lg font-bold text-white mr-1">{vialsNeeded}</span> 
                  x {toxin.unitsPerVial}U 
               </p>
            </div>
         </div>
      </div>

      <div className="flex items-center gap-2 mb-4 text-emerald-300/80 text-xs uppercase tracking-widest font-bold">
        <Syringe size={14} />
        Carga Individual por Músculo
      </div>

      <div className="flex flex-wrap justify-center items-end gap-x-6 gap-y-12 p-8 bg-slate-900/40 rounded-3xl border border-white/10 shadow-inner backdrop-blur-sm">
        {syringePlan.map((syringe, index) => {
          const percentage = (syringe.volume / capacityPerSyringe) * 100;
          
          return (
            <div key={index} className="flex flex-col items-center relative group animate-in zoom-in duration-500" style={{ animationDelay: `${index * 100}ms` }}>
               
               {/* Plunger Handle */}
               <div 
                  className="w-12 h-4 bg-slate-600 rounded-sm mb-0.5 shadow-sm transition-all duration-700 ease-out z-0 relative border-t border-slate-500"
                  style={{ transform: `translateY(${Math.max(10, 120 - percentage)}%)` }} 
               />
               <div 
                  className="w-3 bg-slate-500 mx-auto transition-all duration-700 ease-out relative z-0"
                  style={{ height: '20px' }} 
               />
               
               {/* Syringe Body */}
               <div className="relative w-14 h-40 bg-slate-800/80 rounded-xl border-2 border-slate-600 overflow-hidden shadow-2xl z-10 ring-1 ring-black/20">
                
                {/* Graduations */}
                <div className="absolute right-0 top-0 bottom-0 w-full flex flex-col justify-between py-3 px-1.5 z-30 pointer-events-none opacity-50">
                  {[...Array(11)].map((_, i) => (
                    <div key={i} className={`h-px bg-slate-400 self-end transition-all ${i % 5 === 0 ? 'w-5 opacity-100' : 'w-2.5 opacity-50'}`} />
                  ))}
                </div>
                
                {/* Liquid Level */}
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-emerald-500/80 transition-all duration-700 ease-out backdrop-blur-md"
                  style={{ height: `${percentage}%` }}
                >
                   {/* Internal Shine */}
                   <div className="absolute inset-0 bg-gradient-to-r from-emerald-300/20 via-transparent to-emerald-900/20"></div>
                   <div className="w-full h-px bg-emerald-200/50 shadow-[0_0_10px_rgba(167,243,208,0.5)]"></div>
                </div>

                {/* Rubber Stopper */}
                <div 
                   className="absolute left-0 right-0 h-4 bg-slate-900 transition-all duration-700 ease-out z-20 shadow-lg border-y border-slate-700"
                   style={{ bottom: `${percentage}%` }}
                />

                {/* Gloss Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-black/30 pointer-events-none z-40 rounded-xl ring-inset ring-1 ring-white/10"></div>
              </div>

              {/* Luer Lock Tip */}
              <div className="w-4 h-5 bg-slate-600 -mt-0.5 z-0 rounded-b-md shadow-sm border-x border-b border-slate-500"></div>

              {/* Syringe Label & Contents */}
              <div className="mt-4 flex flex-col items-center gap-2 w-20">
                 <div className="flex flex-wrap justify-center gap-1 w-full">
                   {syringe.muscles.map(m => (
                     <span key={m} className="px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-900/80 text-emerald-300 border border-emerald-500/30 shadow-sm w-full text-center">
                       {m}
                     </span>
                   ))}
                 </div>

                 <span className="text-xs font-mono font-bold text-white mt-1">
                   {syringe.volume.toFixed(2)} mL
                 </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};