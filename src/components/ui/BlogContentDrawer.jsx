import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarDays, UserCircle } from "lucide-react";

export const BlogContentDrawer = ({ post, onClose }) => {
  useEffect(() => {
    if (post) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [post]);

  if (!post) return null;

  return (
    <AnimatePresence>
      {post && (
        <>
          {/* Capa de fondo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] cursor-pointer"
          />

          {/* Panel Principal */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            /* IMPORTANTE: overflow-hidden aquí asegura que el contenido 
               no se salga de las esquinas redondeadas 
            */
            className="fixed bottom-0 left-0 right-0 h-[92vh] bg-white rounded-t-[3rem] z-[70] shadow-2xl border-t border-slate-100 overflow-hidden flex flex-col"
          >
            {/* Cabecera Fija (Sticky Header) */}
            <div className="flex-none bg-white/90 backdrop-blur-md px-8 md:px-12 py-6 flex justify-between items-center border-b border-slate-100 z-20">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 font-sans">
                Detalle de Publicación
              </span>
              <button
                onClick={onClose}
                className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Área de Scroll Interna: 
                Aquí es donde sucede la magia para que el scroll no se "salga" 
            */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-0 m-0">
              <article className="max-w-5xl mx-auto px-8 md:px-12 py-16 pb-32">
                
                {/* Metadatos y Título */}
                <div className="space-y-4 mb-12 border-b border-slate-100 pb-12 text-left">
                  <div className="flex flex-wrap gap-6 text-sm text-slate-500 font-medium font-sans">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-slate-400" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCircle className="w-4 h-4 text-slate-400" />
                      <span className="font-bold text-slate-800">{post.author}</span>
                    </div>
                  </div>
                  
                  <h1 className="text-5xl md:text-6xl font-primary font-bold text-slate-950 leading-tight tracking-tight">
                    {post.title}
                  </h1>
                  
                  <p className="text-xl text-slate-600 leading-relaxed max-w-3xl pt-4 font-sans">
                    {post.excerpt}
                  </p>
                </div>

                {/* Imagen Destacada */}
                <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-lg mb-16 bg-slate-100">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Cuerpo del Texto */}
                <div className="prose prose-slate prose-lg max-w-none space-y-12 text-left font-sans">
                  <section className="space-y-6">
                    <h2 className="text-3xl font-primary border-l-4 border-blue-500 pl-4 font-bold text-slate-900">
                        01. Introducción al Contexto
                    </h2>
                    <p className="text-slate-700 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur. Dictum id sed faucibus convallis in. Facilisi egestas viverra hac mattis nulla. Morbi dignissim velit sed cras cursus est in vitae.
                    </p>
                  </section>

                  <section className="space-y-6 bg-slate-50 p-8 rounded-2xl border border-slate-100">
                    <h2 className="text-3xl font-primary font-bold text-slate-900">02. Metodología Aplicada</h2>
                    <p className="text-slate-700 leading-relaxed">
                      Dictum id sed faucibus convallis in. Facilisi egestas viverra hac mattis nulla. Morbi dignissim velit sed cras cursus est in vitae.
                    </p>
                    <blockquote className="font-primary text-2xl italic text-slate-800 border-l-4 border-slate-300 pl-6 my-8">
                      "La creatividad no es un talento, es una forma de operar."
                    </blockquote>
                  </section>

                  <section className="space-y-6 pb-20">
                    <h2 className="text-3xl font-primary font-bold text-slate-900">03. Resultados</h2>
                    <ul className="list-disc pl-6 space-y-2 text-slate-700">
                      <li>Punto clave de análisis audiovisual.</li>
                      <li>Impacto en las narrativas locales.</li>
                    </ul>
                  </section>
                </div>
              </article>
            </div>
          </motion.div>

          <style jsx>{`
            /* Estilización del scroll por dentro */
            .custom-scrollbar::-webkit-scrollbar {
              width: 8px; /* Un poco más ancho para que se vea intencional */
            }
            .custom-scrollbar::-webkit-scrollbar-track {
              background: transparent;
              /* Margin-top para que el scroll no toque el header pegajoso */
              margin-block: 10px; 
            }
            .custom-scrollbar::-webkit-scrollbar-thumb {
              background: #e2e8f0;
              border-radius: 20px;
              /* Borde transparente crea un efecto de padding lateral al scroll */
              border: 2px solid white;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
              background: #cbd5e1;
            }
          `}</style>
        </>
      )}
    </AnimatePresence>
  );
};