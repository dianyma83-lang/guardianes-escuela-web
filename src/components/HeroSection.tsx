import React from 'react';
import { ArrowDown, BookOpen } from 'lucide-react';
import { PROJECT_IDENTITY } from '../data/projectData';
import { ResilientImage } from './IllustratedVisuals';

export const HeroSection: React.FC = () => {
  const scrollToDiagnosis = () => {
    const el = document.getElementById('diagnostico');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="llanos-horizon-bg border-b border-[#E3DCCD] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna de texto principal */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#5A4835]">
                {PROJECT_IDENTITY.institution} · {PROJECT_IDENTITY.program} · {PROJECT_IDENTITY.group}
              </p>

              <h1
                id="hero-title"
                className="mt-4 font-display text-3xl leading-[1.14] font-semibold text-[#173A27] text-balance sm:text-4xl lg:text-[2.75rem]"
              >
                {PROJECT_IDENTITY.title}
              </h1>

              <blockquote className="mt-6 rounded-2xl border border-[#DDD4C2] bg-[#F5EFE2] px-5 py-4 font-display text-lg leading-relaxed italic text-[#2B4333] sm:text-xl">
                {PROJECT_IDENTITY.introPhrase}
              </blockquote>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#354339]">
                {PROJECT_IDENTITY.heroDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToDiagnosis}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#23533A] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#193E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
              >
                <span>Conoce nuestro proyecto</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#prae"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#C8C0B0] bg-white px-5 py-3 text-sm font-semibold text-[#23533A] transition-colors hover:bg-[#F3ECE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Ver propuesta PRAE</span>
              </a>
            </div>
          </div>

          {/* Columna de ilustración central */}
          <div className="flex flex-col lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#DDD5C5] bg-white p-3 shadow-sm">
              <div className="relative flex-1 overflow-hidden rounded-xl bg-[#EEF3EB]">
                <ResilientImage
                  src="/src/assets/images/hero_escuela_llanera_1796937621756.jpg"
                  alt="Ilustración central de una escuela infantil en los Llanos Orientales rodeada de palmas de moriche, árboles floridos, aves y mariposas, con niños y niñas participando en experiencias de cuidado ambiental."
                  fallbackTitle="Escuela infantil en los Llanos Orientales"
                  aspectClass="aspect-[16/9]"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-xs leading-relaxed text-[#556358]">
                Ilustración pedagógica: entorno escolar rodeado de vegetación llanera, aves, mariposas y experiencias infantiles de cuidado ambiental.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Ficha académica y aclaración de caso ficticio en franja limpia de ancho completo */}
        <div className="mt-10 rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-semibold text-[#6F4730]">Código del caso</p>
              <p className="mt-1 text-sm font-semibold text-[#1F2D24]">{PROJECT_IDENTITY.caseCode}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6F4730]">Asignatura</p>
              <p className="mt-1 text-sm font-medium text-[#1F2D24]">{PROJECT_IDENTITY.subject}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6F4730]">Población participante</p>
              <p className="mt-1 text-sm font-medium text-[#1F2D24]">{PROJECT_IDENTITY.population}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6F4730]">Contexto del caso</p>
              <p className="mt-1 text-sm font-medium text-[#1F2D24]">{PROJECT_IDENTITY.context}</p>
            </div>
          </div>

          <div className="mt-5 border-t border-[#ECE6DA] pt-4 text-sm leading-relaxed text-[#4E3C2B]">
            <strong className="font-semibold text-[#6F4730]">Nota académica importante: </strong>
            {PROJECT_IDENTITY.academicNote}
          </div>
        </div>
      </div>
    </section>
  );
};
