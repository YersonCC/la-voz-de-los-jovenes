import VideoSection from "../components/ui/VideoSection";
import AudioSection from "../components/ui/AudioSection";
import { AnimatedTestimonials } from "../components/ui/AnimatedTestimonials";

function Resultados() {
  const fotoData = [
    {
      quote: "Capturando los mejores momentos del proceso creativo.",
      name: "Taller de Redacción",
      designation: "Sesión Grupal",
      src: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=500&auto=format&fit=crop",
    },
    {
      quote: "La voz de los jóvenes expresada a través de la fotografía.",
      name: "Salida de Campo",
      designation: "Fotografía Urbana",
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=500&auto=format&fit=crop",
    },
    {
      quote: "Trabajo en equipo para lograr alta calidad.",
      name: "Producción",
      designation: "Detrás de cámaras",
      src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=500&auto=format&fit=crop",
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden">
      
      {/* CAPA DE DEGRADADOS: Z-INDEX 0 */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Orbe superior - Celeste */}
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] rounded-full bg-cyan-100/60 blur-[120px]" />
        
        {/* Orbe central - Violeta */}
        <div className="absolute top-[20%] right-[-10%] w-[900px] h-[900px] rounded-full bg-violet-100/70 blur-[150px]" />
        
        {/* Orbe inferior - Rosa */}
        <div className="absolute bottom-[-10%] left-[10%] w-[800px] h-[800px] rounded-full bg-rose-100/60 blur-[120px]" />
      </div>

      {/* CONTENIDO: Z-INDEX 10 Y BG-TRANSPARENT OBLIGATORIO */}
      <div className="relative z-10 bg-transparent">
        <VideoSection />
        <AudioSection />
        <section className="py-20 bg-transparent">
          <div className="text-center mb-10">
            <h2 className="text-5xl font-primary font-bold text-slate-900">
              Galería de Fotos
            </h2>
          </div>
          <AnimatedTestimonials testimonials={fotoData} />
        </section>
      </div>
    </div>
  );
}

export default Resultados;