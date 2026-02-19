import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Video, Image as ImageIcon, Loader2, Play, Upload, Wand2, Key, AlertCircle } from 'lucide-react';

type AITool = 'VEO_VIDEO' | 'GEMINI_EDIT';

export const AILab: React.FC = () => {
  const [activeTool, setActiveTool] = useState<AITool>('VEO_VIDEO');
  const [apiKeySelected, setApiKeySelected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Veo State
  const [veoImage, setVeoImage] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');

  // Gemini Edit State
  const [editImage, setEditImage] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);

  // File Helpers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getBase64Data = (dataUrl: string) => {
    return dataUrl.split(',')[1];
  };

  const getMimeType = (dataUrl: string) => {
    return dataUrl.split(';')[0].split(':')[1];
  };

  // API Key Handling
  const checkApiKey = async () => {
    try {
      // @ts-ignore - aistudio injected by platform
      if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
        setApiKeySelected(true);
        return true;
      } else {
        // @ts-ignore
        if (window.aistudio) {
             // @ts-ignore
             await window.aistudio.openSelectKey();
             setApiKeySelected(true); // Optimistic update per guidelines
             return true;
        }
      }
    } catch (e) {
      console.error("API Key check failed", e);
      setError("Error validando API Key. Por favor intenta de nuevo.");
    }
    return false;
  };

  // VEO Generation
  const handleGenerateVideo = async () => {
    if (!veoImage) return;
    setLoading(true);
    setError(null);
    setGeneratedVideoUrl(null);

    try {
      const hasKey = await checkApiKey();
      if (!hasKey) {
        setLoading(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        image: {
          imageBytes: getBase64Data(veoImage),
          mimeType: getMimeType(veoImage),
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p', // Preview model supports 720p
          aspectRatio: aspectRatio
        }
      });

      // Poll for completion
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (videoUri) {
         // Append API Key to fetch result
         setGeneratedVideoUrl(`${videoUri}&key=${process.env.API_KEY}`);
      } else {
         setError("No se pudo generar el video. Intenta de nuevo.");
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error generando video");
      // If entity not found error, prompt for key again
      if (err.message?.includes('Requested entity was not found')) {
         setApiKeySelected(false);
      }
    } finally {
      setLoading(false);
    }
  };

  // GEMINI Image Editing
  const handleEditImage = async () => {
    if (!editImage || !editPrompt) return;
    setLoading(true);
    setError(null);
    setEditedImageUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: getBase64Data(editImage),
                mimeType: getMimeType(editImage),
              },
            },
            {
              text: editPrompt,
            },
          ],
        },
      });

      // Extract image from response
      let foundImage = false;
      if (response.candidates && response.candidates[0].content.parts) {
         for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
               const base64 = part.inlineData.data;
               const mime = part.inlineData.mimeType || 'image/png';
               setEditedImageUrl(`data:${mime};base64,${base64}`);
               foundImage = true;
               break;
            }
         }
      }

      if (!foundImage) {
        setError("El modelo no devolvió una imagen editada. Intenta mejorar el prompt.");
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error editando imagen");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 pb-20 max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase mb-4">
           <Sparkles size={12} /> Axonia AI Labs
        </div>
        <h2 className="text-3xl font-light text-slate-800 dark:text-white">Laboratorio de <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Inteligencia Artificial</span></h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
          Herramientas experimentales de generación de video y edición de imagen clínica para docencia y simulación.
        </p>
      </div>

      {/* Tool Selector */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setActiveTool('VEO_VIDEO')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all ${
             activeTool === 'VEO_VIDEO' 
             ? 'bg-slate-900 text-white border-slate-700 shadow-xl' 
             : 'bg-white dark:bg-slate-900/50 text-slate-500 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
          }`}
        >
          <Video size={18} /> Animación Veo
        </button>
        <button
          onClick={() => setActiveTool('GEMINI_EDIT')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all ${
             activeTool === 'GEMINI_EDIT' 
             ? 'bg-slate-900 text-white border-slate-700 shadow-xl' 
             : 'bg-white dark:bg-slate-900/50 text-slate-500 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
          }`}
        >
          <ImageIcon size={18} /> Edición Gemini
        </button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center gap-3 border border-red-200 dark:border-red-800/50">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {/* VEO INTERFACE */}
      {activeTool === 'VEO_VIDEO' && (
        <div className="glass-panel p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900/60 shadow-sm animate-in slide-in-from-bottom-4">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            
            <div className="space-y-6">
               <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors relative">
                  {!veoImage ? (
                    <>
                      <Upload className="mx-auto text-slate-400 mb-4" size={32} />
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Sube una imagen de referencia</p>
                      <p className="text-xs text-slate-500 mt-1">JPG o PNG (Max 5MB)</p>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setVeoImage)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </>
                  ) : (
                    <div className="relative">
                      <img src={veoImage} alt="Preview" className="w-full h-48 object-cover rounded-lg shadow-md" />
                      <button 
                        onClick={() => setVeoImage(null)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                      >
                        <Wand2 size={14} />
                      </button>
                    </div>
                  )}
               </div>

               <div>
                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Formato de Salida</label>
                 <div className="flex gap-2">
                    <button 
                      onClick={() => setAspectRatio('16:9')}
                      className={`flex-1 py-2 px-3 rounded-lg border text-sm ${aspectRatio === '16:9' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700 text-slate-600'}`}
                    >
                      Paisaje (16:9)
                    </button>
                    <button 
                      onClick={() => setAspectRatio('9:16')}
                      className={`flex-1 py-2 px-3 rounded-lg border text-sm ${aspectRatio === '9:16' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700 text-slate-600'}`}
                    >
                      Retrato (9:16)
                    </button>
                 </div>
               </div>

               <button
                  onClick={handleGenerateVideo}
                  disabled={loading || !veoImage}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                    loading || !veoImage
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:scale-[1.02]'
                  }`}
               >
                 {loading ? <Loader2 className="animate-spin" /> : <Video size={20} />}
                 {loading ? "Generando Video (Esto toma un momento)..." : "Generar Video con Veo"}
               </button>
               
               <p className="text-[10px] text-center text-slate-500">
                  Requiere una cuenta de facturación GCP válida. <br/>
                  <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline hover:text-indigo-500">Información sobre facturación</a>
               </p>
            </div>

            <div className="bg-slate-100 dark:bg-slate-950 rounded-2xl h-full min-h-[300px] flex items-center justify-center border border-slate-200 dark:border-slate-800 relative overflow-hidden">
               {generatedVideoUrl ? (
                 <video 
                   src={generatedVideoUrl} 
                   controls 
                   autoPlay 
                   loop
                   className="w-full h-full object-contain"
                 />
               ) : (
                 <div className="text-center text-slate-400 p-8">
                    {loading ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Veo está imaginando el movimiento...</p>
                      </div>
                    ) : (
                      <>
                        <Play size={48} className="mx-auto mb-2 opacity-20" />
                        <p>El video generado aparecerá aquí</p>
                      </>
                    )}
                 </div>
               )}
            </div>

          </div>
        </div>
      )}

      {/* GEMINI INTERFACE */}
      {activeTool === 'GEMINI_EDIT' && (
        <div className="glass-panel p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900/60 shadow-sm animate-in slide-in-from-bottom-4">
          <div className="grid md:grid-cols-2 gap-8 items-start">
             
             <div className="space-y-6">
                <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 text-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors relative">
                  {!editImage ? (
                    <>
                      <Upload className="mx-auto text-slate-400 mb-4" size={32} />
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Imagen a Editar</p>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setEditImage)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </>
                  ) : (
                    <div className="relative">
                      <img src={editImage} alt="Source" className="w-full h-40 object-cover rounded-lg shadow-md" />
                      <button 
                        onClick={() => setEditImage(null)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                      >
                        <Wand2 size={14} />
                      </button>
                    </div>
                  )}
               </div>

               <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Instrucción de Edición</label>
                  <textarea
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    placeholder="Ej: Elimina el fondo, añade un filtro de alto contraste, resalta la zona de la muñeca..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[100px]"
                  />
               </div>

               <button
                  onClick={handleEditImage}
                  disabled={loading || !editImage || !editPrompt}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                    loading || !editImage || !editPrompt
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:scale-[1.02]'
                  }`}
               >
                 {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
                 {loading ? "Procesando Imagen..." : "Editar con Gemini Flash"}
               </button>
             </div>

             <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Resultado</h3>
                <div className="bg-slate-100 dark:bg-slate-950 rounded-2xl h-[400px] flex items-center justify-center border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                   {editedImageUrl ? (
                     <img src={editedImageUrl} alt="Edited Result" className="w-full h-full object-contain" />
                   ) : (
                     <div className="text-center text-slate-400 p-8">
                       {loading ? <Loader2 className="animate-spin mx-auto mb-2" size={32} /> : <ImageIcon size={48} className="mx-auto mb-2 opacity-20" />}
                       <p>{loading ? "Gemini está trabajando..." : "La imagen editada aparecerá aquí"}</p>
                     </div>
                   )}
                </div>
             </div>

          </div>
        </div>
      )}

    </div>
  );
};