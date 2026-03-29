import React from "react";
import { Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#E6C15C] text-[#280F00] font-primary text-center py-4 flex flex-col sm:flex-row items-center justify-center gap-2">
      <span>© 2025. Desarrollado por</span>
      <a
        href="https://github.com/YersonCC"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 hover:text-gray-200 transition-colors"
      >
        <Github size={18} />
      </a>
    </footer>
  );
}
