import { useState } from "react";
import { Youtube, Lightbulb, Monitor, Target } from "lucide-react";

const STRATEGY_CARDS = [
  {
    icon: Lightbulb,
    title: "Estrategias implementadas",
    color: "amber",
    body: "Se diseñó e implementó la propuesta pedagógica \"Escuela filosofante desde el arte, la interdisciplinariedad y la conversación\". Integró debates, mesas redondas, conversatorios, dramatizaciones y obras de teatro para fortalecer la oralidad de forma transversal a todas las áreas del conocimiento.",
  },
  {
    icon: Monitor,
    title: "Uso de las TIC",
    color: "blue",
    body: "Las TIC se integraron bajo el enfoque conectivista mediante la creación de podcasts, videos educativos en YouTube, una página web institucional, Google Meet, Google Sites y WhatsApp, extendiendo el aprendizaje más allá del aula y fomentando competencias digitales.",
  },
  {
    icon: Target,
    title: "Propósito de la estrategia",
    color: "teal",
    body: "Fortalecer las habilidades de expresión oral promoviendo participación activa, argumentación y seguridad comunicativa. Se superaron las limitaciones de la pedagogía tradicional generando ambientes dinámicos donde los estudiantes desarrollaron pensamiento crítico y competencias sociales.",
  },
];

const colorMap = {
  amber: {
    icon: "bg-amber-50 text-amber-700",
    border: "border-amber-200",
    accent: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700",
  },
  blue: {
    icon: "bg-blue-50 text-blue-700",
    border: "border-blue-200",
    accent: "bg-blue-500",
    badge: "bg-blue-50 text-blue-700",
  },
  teal: {
    icon: "bg-teal-50 text-teal-700",
    border: "border-teal-200",
    accent: "bg-teal-500",
    badge: "bg-teal-50 text-teal-700",
  },
};

const VIDEOS = [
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

// ─── Subcomponente: tarjeta de estrategia ────────────────────────────────────
const StrategyCard = ({ icon: Icon, title, body, color, index }) => {
  const styles = colorMap[color];
  return (
    <article
      className={`
        bg-white rounded-2xl border ${styles.border}
        p-6 flex flex-col gap-4 shadow-sm
        opacity-0 animate-fade-in-up
      `}
      style={{ animationDelay: `${index * 120}ms`, animationFillMode: "forwards" }}
    >
      {/* Cabecera de la card */}
      <header className="flex items-center gap-3">
        <span className={`p-2.5 rounded-xl ${styles.icon}`} aria-hidden="true">
          <Icon className="w-5 h-5" />
        </span>
        <h3 className="text-base font-primary font-bold text-slate-900 leading-snug">
          {title}
        </h3>
      </header>

      {/* Separador colorido */}
      <div className={`h-0.5 w-10 rounded-full ${styles.accent}`} aria-hidden="true" />

      {/* Cuerpo */}
      <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
    </article>
  );
};

// ─── Subcomponente: ítem de la lista de videos ───────────────────────────────
const VideoListItem = ({ video, isActive, onClick }) => (
  <li>
    <button
      onClick={onClick}
      aria-current={isActive ? "true" : undefined}
      className={`w-full flex gap-4 p-3 rounded-xl transition-all duration-200 text-left ${
        isActive ? "bg-blue-50 ring-1 ring-slate-200" : "hover:bg-slate-50"
      }`}
    >
      <div className="relative shrink-0">
        <img
          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
          alt={`Miniatura de ${video.title}`}
          className="w-28 h-16 object-cover rounded-lg shadow-sm"
          loading="lazy"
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
  </li>
);

// ─── Componente principal ────────────────────────────────────────────────────
const VideoSection = () => {
  const [current, setCurrent] = useState(VIDEOS[0]);

  return (
    <section
      className="min-h-screen bg-transparent py-12 px-4 sm:px-6 lg:px-8"
      aria-labelledby="proceso-heading"
    >
      <div className="max-w-7xl mx-auto animate-fade-in-up">

        {/* ── Cabecera de sección ── */}
        <header className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-6">
          <div className="p-2 rounded-lg" aria-hidden="true">
            <Youtube className="text-gray-600 w-8 h-8" />
          </div>
          <div>
            <h2
              id="proceso-heading"
              className="text-3xl font-primary font-extrabold text-slate-900 tracking-tight"
            >
              Proceso
            </h2>
          </div>
        </header>

        {/* ── Grid de cards informativas ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10"
          role="list"
          aria-label="Información del proyecto"
        >
          {STRATEGY_CARDS.map((card, i) => (
            <StrategyCard key={card.title} {...card} index={i} />
          ))}
        </div>

        {/* ── Layout principal: reproductor + lista ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Columna del reproductor (2/3 en desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 ring-1 ring-slate-200">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${current.id}?autoplay=0&rel=0`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-2">
              <h2 className="text-2xl font-primary font-bold text-slate-900">
                {current.title}
              </h2>
              <p className="text-slate-600 mt-2 leading-relaxed">
                En esta lección exploramos a fondo los conceptos de{" "}
                {current.title.toLowerCase()}. Aprenderás buenas prácticas y
                cómo implementar soluciones eficientes en tus proyectos reales.
              </p>
            </div>
          </div>

          {/* Columna de la lista (1/3 en desktop) */}
          <aside
            aria-label="Lista de videos"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]"
          >
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-primary font-bold text-slate-800">Videos</h3>
            </div>

            <ol className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
              {VIDEOS.map((video) => (
                <VideoListItem
                  key={video.id}
                  video={video}
                  isActive={current.id === video.id}
                  onClick={() => setCurrent(video)}
                />
              ))}
            </ol>
          </aside>

        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.45s ease both;
        }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </section>
  );
};

export default VideoSection;