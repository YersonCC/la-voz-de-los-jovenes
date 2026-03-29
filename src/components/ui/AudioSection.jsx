import React, { useState, useRef } from "react";
import { Play, Pause, Mic, Volume2 } from "lucide-react";
import audiosData from "../../data/audios.json";
import AudioProgressBar from "./AudioProgressBar";

const AudioSection = () => {
  const audios = audiosData;
  const [activeAudio, setActiveAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handlePlayPause = (audio) => {
    if (activeAudio?.id === audio.id) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else {
      setActiveAudio(audio);
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.src = audio.file;
        audioRef.current.play();
      }
    }
  };

  return (
    <section className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Elemento de audio oculto */}
      <audio 
        ref={audioRef} 
        onEnded={() => setIsPlaying(false)}
        className="hidden" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Encabezado Estilo Minimalista */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-primary font-semibold text-slate-900 mb-4 tracking-tight">
            Audios
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500 leading-relaxed">
            {activeAudio 
              ? `Estás escuchando a: ${activeAudio.estudiante}` 
              : "Selecciona un audio para comenzar la experiencia literaria."}
          </p>
        </div>

        {/* Card Principal - Diseño Proporcional */}
        <div className="bg-[#F8F9FA] rounded-[2.5rem] p-6 md:p-12 border border-slate-100 shadow-sm">
          {/* Área de Arte */}
          <div className="relative w-full aspect-video md:aspect-[21/9] bg-[#D9D9D9] rounded-[2rem] mb-10 overflow-hidden flex items-center justify-center group">
            <img
              src="/src/assets/fondo-podcast.jpg"
              alt="Fondo Podcast"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Capa de superposición (Overlay) con Blur y Opacidad */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] group-hover:backdrop-blur-[4px] transition-all duration-500"></div>
            <div className="relative z-10 flex flex-col items-center space-y-4 text-center px-4 w-full">
              <div className="bg-white/20 p-6 rounded-full backdrop-blur-md border border-white/30 shadow-2xl animate-ease-in-out group-hover:animate-pulse transition-all">
                <Mic className={`w-12 h-12 md:w-16 md:h-16 text-white opacity-90 ${isPlaying ? "animate-pulse" : ""}`} />
              </div>

              <div className="space-y-1">
                <p className="text-white font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs drop-shadow-md">
                  {activeAudio ? activeAudio.estudiante : "Podcast Interface"}
                </p>
                <div className="w-12 h-[2px] bg-white/50 mx-auto rounded-full"></div>
              </div>

              {/* Implementación de la Barra de Progreso */}
              {activeAudio && <AudioProgressBar audioRef={audioRef} />}
            </div>
          </div>

          {/* Listado de Audios con Scroll limitado a 4 elementos aproximadamente */}
          <div className="space-y-6">
            <h3 className="text-xl font-primary font-semibold text-slate-800 px-2">
              Audios
            </h3>

            <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {audios.map((audio) => (
                <button
                  key={audio.id}
                  onClick={() => handlePlayPause(audio)}
                  className={`w-full flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-[1.5rem] transition-all duration-300 text-left group
                    ${activeAudio?.id === audio.id ? "bg-slate-200 shadow-inner" : "bg-[#E9ECEF] hover:bg-slate-200"}`}
                >
                  {/* Botón Play Estilizado */}
                  <div
                    className={`shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-transform group-hover:scale-105
                    ${activeAudio?.id === audio.id ? "bg-slate-800" : "bg-[#ADB5BD]"}`}
                  >
                    {activeAudio?.id === audio.id && isPlaying ? (
                       <Pause className="w-6 h-6 md:w-8 md:h-8 text-white fill-current" />
                    ) : (
                       <Play className={`w-6 h-6 md:w-8 md:h-8 fill-current ${activeAudio?.id === audio.id ? "text-white" : "text-slate-600"}`} />
                    )}
                  </div>

                  {/* Texto descriptivo */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base text-slate-700 font-medium leading-snug line-clamp-1">
                      {audio.titulo}
                    </p>
                    <p className="text-xs md:text-sm text-slate-500 leading-snug line-clamp-1">
                      {audio.autor}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Estilos CSS para el scrollbar */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </section>
  );
};

export default AudioSection;