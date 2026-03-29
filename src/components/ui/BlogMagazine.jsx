import React from "react";
import { Search } from "lucide-react";

export const BlogMagazine = ({ featuredPost, posts, onPostClick }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white text-slate-900">
      
      {/* --- ENCABEZADO EDITORIAL --- */}
      <div className="mb-12">
        <h1 className="text-5xl font-semibold font-primary mb-4 text-[#280F00]">La voz de los jóvenes</h1>
        <p className="text-slate-600 max-w-xl text-sm leading-relaxed">
          Notas detalladas sobre el proyecto, crónicas y reflexiones audiovisuales. 
          Explora nuestro archivo o comienza con la historia destacada.
        </p>
      </div>

      {/* --- SECCIÓN HERO (CARD INTEGRADA CON CLIC) --- */}
      <div 
        className="relative w-full aspect-video md:aspect-[21/9] rounded-[2.5rem] overflow-hidden shadow-2xl mb-20 group"
      >
        {/* Imagen de fondo completa */}
        <img 
          src={featuredPost.image} 
          alt="Featured Cover" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Degradado negro de abajo hacia arriba para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

        {/* Contenedor del Texto sobre la imagen */}
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 lg:p-16 flex flex-col justify-end">
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-widest mb-4 border border-white/30">
              Cover story
            </span>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-primary font-bold text-white mb-4 drop-shadow-lg">
              {featuredPost.title}
            </h2>
            
            <p className="text-gray-200 text-base md:text-lg mb-8 leading-relaxed max-w-3xl drop-shadow-md">
              {featuredPost.excerpt}
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-white/50 overflow-hidden">
                <img 
                  src={`https://ui-avatars.com/api/?name=${featuredPost.author}&background=0ea5e9&color=fff`} 
                  alt="Author" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-sm">
                <p className="text-white font-bold">{featuredPost.author}</p>
                <p className="text-gray-300">{featuredPost.date}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- SECCIÓN ARCHIVO --- */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 border-b border-slate-100 pb-8">
        <h2 className="text-4xl font-primary font-semibold text-slate-900">Publicaciones</h2>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by title or topic..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Grid de Posts con función onPostClick */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post, idx) => (
          <div 
            key={idx} 
            onClick={() => onPostClick(post)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video mb-6 overflow-hidden rounded-[2rem] bg-slate-100 border border-slate-100 shadow-sm transition-all duration-300 group-hover:shadow-md">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              {post.date}
            </p>
            <h3 className="text-2xl font-primary font-bold text-slate-900 mb-3 group-hover:text-slate-600 transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-6">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                <img src={`https://ui-avatars.com/api/?name=${post.author}`} alt="Avatar" />
              </div>
              <span className="text-xs font-bold text-slate-800">{post.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};