import React, { useState, useRef } from "react";
import { Play, Pause, Mic } from "lucide-react";
import audiosData from "../../data/audios.json";
import AudioProgressBar from "./AudioProgressBar";

const AudioSection = () => {
  const audios = audiosData;
  const [activeAudio, setActiveAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handlePlayPause = (audio) => {
    if (activeAudio?.id === audio.id) {
      isPlaying ? audioRef.current.pause() : audioRef.current.play();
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
    // CAMBIO: bg-transparent
    <section className="min-h-screen bg-transparent py-12 px-4 sm:px-6 lg:px-8">
      <audio ref={audioRef} onEnded={() => setIsPlaying(false)} className="hidden" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-primary font-semibold text-slate-900 mb-4 tracking-tight">
            Audios
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500">
            {activeAudio ? `Escuchando a: ${activeAudio.estudiante}` : "Selecciona un audio para comenzar."}
          </p>
        </div>

        {/* CAMBIO: bg-white/30 y backdrop-blur para que el degradado "atraviese" la card */}
        <div className="bg-white/30 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-12 border border-white/40 shadow-xl">
          <div className="relative w-full aspect-video md:aspect-[21/9] bg-slate-200 rounded-[2rem] mb-10 overflow-hidden flex items-center justify-center group">
            <img src="/src/assets/fondo-podcast.jpg" alt="Fondo" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
            <div className="relative z-10 flex flex-col items-center space-y-4 w-full">
              <div className="bg-white/20 p-6 rounded-full backdrop-blur-md border border-white/30">
                <Mic className={`w-12 h-12 text-white ${isPlaying ? "animate-pulse" : ""}`} />
              </div>
              {activeAudio && <AudioProgressBar audioRef={audioRef} />}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-primary font-semibold text-slate-800 px-2">Listado de Audios</h3>
            <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {audios.map((audio) => (
                <button
                  key={audio.id}
                  onClick={() => handlePlayPause(audio)}
                  // CAMBIO: bg-white/50 para transparencia en los items
                  className={`w-full flex items-center gap-4 p-4 rounded-[1.5rem] transition-all duration-300 text-left group
                    ${activeAudio?.id === audio.id ? "bg-white shadow-md scale-[1.01]" : "bg-white/50 hover:bg-white/80"}`}
                >
                  <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-transform
                    ${activeAudio?.id === audio.id ? "bg-slate-800" : "bg-slate-300"}`}>
                    {activeAudio?.id === audio.id && isPlaying ? (
                       <Pause className="w-5 h-5 text-white fill-current" />
                    ) : (
                       <Play className={`w-5 h-5 fill-current ${activeAudio?.id === audio.id ? "text-white" : "text-slate-600"}`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700">{audio.titulo}</p>
                    <p className="text-xs text-slate-500">{audio.autor}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AudioSection;