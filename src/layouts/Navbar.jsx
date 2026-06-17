import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef(null);

  const navLinks = [
    { to: "/", label: "Inicio" },
    { to: "/resultados", label: "Resultados" },
    { to: "/periodico", label: "Periódico Audiovisual" },
  ];

  const linkStyles = ({ isActive }) =>
    `relative font-primary font-semibold transition-colors duration-300 px-1 text-lg md:text-base
    ${isActive ? "text-[#5A3900]" : "text-[#280F00] hover:text-[#5A3900]"}
    md:after:content-[''] md:after:absolute md:after:left-0 md:after:-bottom-1
    md:after:h-0.5 md:after:bg-[#5A3900] md:after:transition-all md:after:duration-300
    ${isActive ? "md:after:w-full" : "md:after:w-0"}`;

  // Cierre con Escape + bloqueo de scroll del body
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Mover el foco al botón de cierre cuando el sidebar se abre
  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  return (
    <>
      <nav className="bg-[#E6C15C] border-b border-[#E2E8F0] shadow-sm sticky top-0 z-[100]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between md:justify-center items-center">
          {/* BOTÓN HAMBURGUESA (Móvil) */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={isOpen}
            aria-controls="sidebar-nav"
            className="md:hidden text-[#280F00] p-1 hover:bg-[#D4B152] rounded-lg transition-colors"
          >
            <Menu size={28} />
          </button>

          <div className="md:hidden font-primary font-bold text-[#280F00] tracking-tight">
            MENÚ
          </div>

          {/* MENÚ DESKTOP */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkStyles}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* MENÚ MÓVIL LATERAL */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Capa oscura de fondo (Backdrop) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] md:hidden"
            />

            {/* Panel del Sidebar */}
            <motion.div
              id="sidebar-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-[#E6C15C] z-[120] shadow-2xl md:hidden p-6 flex flex-col"
            >
              {/* Cabecera del Sidebar */}
              <div className="flex justify-between items-center mb-10 pb-6 border-b border-[#D4B152]">
                <span className="font-primary font-bold text-[#5A3900]">
                  NAVEGACIÓN
                </span>
                <button
                  ref={closeButtonRef}
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar menú de navegación"
                  className="p-2 text-[#280F00] hover:bg-[#D4B152] rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Links Verticales */}
              <nav aria-label="Navegación principal">
                <div className="flex flex-col gap-8">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className={linkStyles}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;