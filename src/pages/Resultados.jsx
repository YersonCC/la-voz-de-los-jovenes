import VideoSection from "../components/ui/VideoSection";
import AudioSection from "../components/ui/AudioSection";
import { AnimatedTestimonials } from "../components/ui/AnimatedTestimonials";

function Resultados() {
  // Datos para las fotos
  const fotoData = [
    {
      quote: "Capturando los mejores momentos del proceso creativo en el periódico.",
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
      quote: "Trabajo en equipo para lograr resultados audiovisuales de alta calidad.",
      name: "Producción",
      designation: "Detrás de cámaras",
      src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=500&auto=format&fit=crop",
    },
  ];

  return (
    <div className="w-full bg-white">

      {/* VIDEOS */}
      <VideoSection />

      {/* AUDIOS */}
      <AudioSection />

      {/* FOTOS */}
      <section className="py-20 bg-gray-50">
        <div className="text-center mb-10">
          <h2 className="text-5xl font-primary font-bold text-slate-900">
            Galería de Fotos
          </h2>
          
        </div>
        
        <AnimatedTestimonials testimonials={fotoData} />
      </section>

    </div>
  );
}

export default Resultados;