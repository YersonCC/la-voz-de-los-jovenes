import { useState } from "react";
import { PlayCircle, Youtube } from "lucide-react"; // Opcional: iconografía para un look más pro

const VideoSection = () => {
  const videos = [
  { id: "5NFNtx8cMqY", title: "Video 1" },
  { id: "_yOipL2X_30", title: "Video 2" },
  { id: "iB4QSyh83e0", title: "Video 3" },
  { id: "o_RXuWjbOAY", title: "Video 4" },
  { id: "FJzdaA1Bxno", title: "Video 5" },
  { id: "f58bkh_74jU", title: "Video 6" },

  { id: "LiPk-edYHlI", title: "Video 7" },
  { id: "nZjLC-pSkwY", title: "Video 8" },
  { id: "wvub5r1MqXw", title: "Video 9" },
  { id: "h7CZhyO1T6k", title: "Video 10" },
  { id: "8OgO8hTWpHM", title: "Video 11" },
  { id: "SJFQi8lo4SU", title: "Video 12" },

  { id: "rvfDyBiu3S0", title: "Video 13" },
  { id: "ua_yEEbKFKA", title: "Video 14" },

  { id: "szoxPyuOJJM", title: "Video 15" },
  { id: "3AJQM92B1c0", title: "Video 16" },
  { id: "Ltg_Nfs8hEA", title: "Video 17" },

  { id: "uJio4et2_1Q", title: "Video 18" },
  { id: "wVUhUw9LAL8", title: "Video 19" },
  { id: "CqEsW8k6QkY", title: "Video 20" },
  { id: "1AGv93ustRI", title: "Video 21" },

  { id: "UB8iQ-KWMAQ", title: "Video 22" },
  { id: "aSHMvGgdXD4", title: "Video 23" },

  { id: "SZuxxC3PPhs", title: "Video 24" },
  { id: "ELrJA9t9V2M", title: "Video 25" },
  { id: "sYQlKV1tbpA", title: "Video 26" },
  ];

  const [current, setCurrent] = useState(videos[0]);

  return (
    <section className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto animate-fade-in-up">
        {/* Cabecera */}
        <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-6">
          <div className=" p-2 rounded-lg">
            <Youtube className="text-gray-600 w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-primary font-extrabold text-slate-900 tracking-tight">
              Proceso
            </h2>
          </div>
        </div>

        {/* Layout Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 🎬 Columna del Video Principal (2/3 en desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 ring-1 ring-slate-200">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${current.id}?autoplay=0&rel=0`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            
            <div className="p-2">
              <h1 className="text-2xl font-primary font-bold text-slate-900">{current.title}</h1>
              <p className="text-slate-600 mt-2 leading-relaxed">
                En esta lección exploramos a fondo los conceptos de {current.title.toLowerCase()}. 
                Aprenderás buenas prácticas y cómo implementar soluciones eficientes en tus proyectos reales.
              </p>
            </div>
          </div>

          {/* 📃 Columna de la Lista (1/3 en desktop) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-primary font-bold text-slate-800">Videos</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
              {videos.map((video) => {
                const isActive = current.id === video.id;
                return (
                  <button
                    key={video.id}
                    onClick={() => setCurrent(video)}
                    className={`w-full flex gap-4 p-3 rounded-xl transition-all duration-200 group text-left ${
                      isActive 
                        ? "bg-blue-50 ring-1 ring-[#E2E8F0]" 
                        : "hover:bg-slate-50"
                    }`}
                  >
                    {/* Thumbnail con Overlay de Play */}
                    <div className="relative shrink-0">
                      <img
                        src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                        alt={video.title}
                        className="w-28 h-16 object-cover rounded-lg shadow-sm"
                      />
                      
                      
                    </div>

                    <div className="flex flex-col justify-center min-w-0">
                      <p className={`text-sm font-bold line-clamp-2 leading-snug ${
                        isActive ? "text-[#280F00]" : "text-slate-800"
                      }`}>
                        {video.title}
                      </p>
                      <span className="text-xs text-slate-400 mt-1 font-medium">
                        {video.duration} • Lección
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Estilos para el scrollbar */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </section>
  );
};

export default VideoSection;