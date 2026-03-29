import React, { useState } from "react";
import { BlogMagazine } from "../components/ui/BlogMagazine";
import { BlogContentDrawer } from "../components/ui/BlogContentDrawer"; // El componente que creamos antes

function PeriodicoAudiovisual() {
  // Estado para el post seleccionado
  const [selectedPost, setSelectedPost] = useState(null);

  const featured = {
    title: "Crónicas del Mañana: 2024",
    excerpt: "Explora las últimas actualizaciones y mejoras en nuestra narrativa audiovisual. Descubre nuevas funciones y mejoras que elevan la experiencia del usuario.",
    author: "La Voz de los Jóvenes",
    date: "Marzo 21, 2024",
    image: "https://images.unsplash.com/photo-1550029330-8dbccaade873?q=80&w=800&auto=format&fit=crop"
  };

  const archivePosts = [
    {
      title: "Entendiendo los Procesos Creativos",
      excerpt: "Una guía completa para entender cómo nacen las ideas en los colectivos juveniles de la región.",
      author: "Admin",
      date: "FEB 14, 2024",
      image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=500&auto=format&fit=crop"
    },
    {
      title: "Diseño y Estructura Editorial",
      excerpt: "Cómo organizar la información para que el impacto social sea mayor y más efectivo.",
      author: "Editor",
      date: "MAR 9, 2024",
      image: "https://images.unsplash.com/photo-1504711432869-7155c270d744?q=80&w=500&auto=format&fit=crop"
    },
    {
      title: "Nuevas Tecnologías Audiovisuales",
      excerpt: "Un vistazo a las herramientas de IA y edición que estamos implementando en el proyecto.",
      author: "Tech Team",
      date: "APR 4, 2024",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=500&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4 animate-fade-in-up">
      {/* Pasamos la función para capturar el clic */}
      <BlogMagazine 
        featuredPost={featured} 
        posts={archivePosts} 
        onPostClick={(post) => setSelectedPost(post)} 
      />

      {/* Componente que replica "Blog Content Sections" de Aceternity */}
      <BlogContentDrawer 
        post={selectedPost} 
        onClose={() => setSelectedPost(null)} 
      />
    </div>
  );
}

export default PeriodicoAudiovisual;