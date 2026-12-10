import React, { useEffect, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/projectData';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('inicio');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-22% 0px -65% 0px', threshold: 0.05 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DDD5C5] bg-[#FAF7F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('inicio');
            }}
            className="font-display text-base font-semibold tracking-tight text-[#1E3F2B] whitespace-nowrap shrink-0 rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A] sm:text-lg"
          >
            Guardianes de nuestra escuela
          </a>

          {/* Navegación horizontal amplia en computadores */}
          <nav
            aria-label="Menú principal del proyecto"
            className="hidden xl:flex items-center gap-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#23533A] ${
                    isActive
                      ? 'border-[#23533A] text-[#173A27]'
                      : 'border-transparent text-[#4B5A50] hover:border-[#9DB5A3] hover:text-[#173A27]'
                  }`}
                >
                  {item.shortLabel}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inicio');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#C6D4C4] bg-[#EEF4EC] px-3.5 py-2 text-xs font-semibold text-[#1E3F2B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#DFEBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver al inicio</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-project-menu"
              aria-label={mobileOpen ? 'Cerrar menú de secciones' : 'Abrir menú de secciones'}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#C8C0B0] bg-white px-3.5 text-sm font-semibold text-[#1F2D24] transition-colors hover:bg-[#F3ECE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A] xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-[#23533A]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 text-[#23533A]" aria-hidden="true" />
              )}
              <span>Menú</span>
            </button>
          </div>
        </div>

        {/* Menú desplegable para celulares y tabletas */}
        {mobileOpen && (
          <nav
            id="mobile-project-menu"
            aria-label="Secciones del proyecto"
            className="border-t border-[#E2DACB] bg-[#FAF7F0] px-4 py-4 shadow-lg xl:hidden"
          >
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A] ${
                      isActive
                        ? 'bg-[#23533A] text-white'
                        : 'bg-white/80 text-[#26352B] hover:bg-[#EAE3D5]'
                    }`}
                  >
                    {item.fullLabel}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Botón flotante accesible para regresar al inicio */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => navigateTo('inicio')}
          aria-label="Regresar al inicio de la página"
          className="fixed right-5 bottom-5 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1E3F2B]/20 bg-[#23533A] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#1A402C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span>Inicio</span>
        </button>
      )}
    </>
  );
};
