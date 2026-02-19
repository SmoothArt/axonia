import React from 'react';
import { X, Briefcase, Users, FileHeart } from 'lucide-react';
import { ADVISORY_CONTENT } from '../constants';

interface ManagementModalProps {
  onClose: () => void;
}

export const ManagementModal: React.FC<ManagementModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-indigo-600 p-6 flex justify-between items-center text-white">
          <h2 className="text-2xl font-light">Gestión y Familia</h2>
          <button onClick={onClose} className="hover:bg-indigo-500 p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-8 space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-indigo-900 mb-2 flex items-center gap-2">
              <FileHeart className="text-indigo-500" />
              Cross-Partner Taxation
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {ADVISORY_CONTENT.points[0].body}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-indigo-900 mb-2 flex items-center gap-2">
               <Users className="text-indigo-500" />
               Protocolo SETRI: Humildad y Colaboración
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {ADVISORY_CONTENT.points[2].body}
            </p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <h4 className="font-medium text-indigo-900 mb-1">¿Necesitas soporte en gestión?</h4>
              <p className="text-sm text-indigo-700">
                Contacta con nuestro equipo de coordinación para resolver dudas administrativas o de protocolo.
              </p>
            </div>
            <a 
              href="mailto:gestion@setri.es?subject=Duda%20sobre%20Gesti%C3%B3n%20SETRI"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Briefcase size={18} />
              Dudas sobre Gestión
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
