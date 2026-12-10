import React from 'react';
import { BookOpen, ExternalLink, Music, Sparkles, UserCheck, Package } from 'lucide-react';
import { BOOKLET_DATA, EXPERIENCES_DATA, SONG_DATA } from '../data/projectData';
import { LlanosNatureDivider, ResilientImage } from './IllustratedVisuals';

export const ResourcesAndExperiencesSection: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* SECCIÓN 6: CANCIÓN AMBIENTAL DE SUNO */}
      <section id="cancion" aria-labelledby="cancion-title">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#6F4730]">06 · Recurso musical pedagógico</p>
          <h2
            id="cancion-title"
            className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
          >
            Canción ambiental: «{SONG_DATA.title}»
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
          <div className="overflow-hidden rounded-xl bg-[#EEF3EB] lg:col-span-6">
            <ResilientImage
              src={SONG_DATA.imagePath}
              alt={SONG_DATA.imageAlt}
              fallbackTitle={SONG_DATA.title}
              aspectClass="aspect-[4/3]"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                  <Music className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6F4730]">Obra musical en Suno</p>
                  <h3 className="font-display text-xl font-semibold text-[#173A27]">
                    {SONG_DATA.title}
                  </h3>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#E6DFD1] bg-[#FAF7F0] p-5">
                <h4 className="text-sm font-semibold text-[#173A27]">Descripción pedagógica</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[#354339]">
                  {SONG_DATA.description}
                </p>
              </div>

              {/* Tarjeta visual de acceso a reproducción en la plataforma original */}
              <div className="mt-5 rounded-xl border border-[#D4E2D5] bg-[#F2F7F2] p-5">
                <p className="text-sm font-medium text-[#244230]">
                  Reproducción disponible en la plataforma original de Suno
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4C6253]">
                  Al abrir el enlace se accede directamente a la canción creada para el proyecto académico del Grupo 8.
                </p>
                <div className="mt-4">
                  <a
                    href={SONG_DATA.sunoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#23533A] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#193E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
                  >
                    <Music className="h-4 w-4" aria-hidden="true" />
                    <span>Escuchar canción en Suno</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#5A6B5D]">
              Enlace original:{' '}
              <a
                href={SONG_DATA.sunoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#23533A]/40 underline-offset-2 hover:text-[#173A27]"
              >
                {SONG_DATA.sunoUrl}
              </a>
            </p>
          </div>
        </div>
      </section>

      <LlanosNatureDivider />

      {/* SECCIÓN 7: CARTILLA DIGITAL */}
      <section id="cartilla" aria-labelledby="cartilla-title">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#6F4730]">07 · Literatura infantil y contexto llanero</p>
          <h2
            id="cartilla-title"
            className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
          >
            Cartilla digital
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#DDD5C5] bg-[#FCF9F2] p-6 shadow-sm lg:grid-cols-12 lg:p-8">
          {/* Portada ilustrada del cuento */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border-2 border-[#CBB89D] bg-white p-3 shadow-sm">
              <div className="overflow-hidden rounded-xl bg-[#F4EFE2]">
                <ResilientImage
                  src={BOOKLET_DATA.imagePath}
                  alt={BOOKLET_DATA.imageAlt}
                  fallbackTitle={BOOKLET_DATA.title}
                  aspectClass="aspect-[3/4]"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-center font-display text-sm font-semibold text-[#173A27]">
                {BOOKLET_DATA.title}
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold text-[#6F4730]">Cuento digital ilustrado</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl">
              {BOOKLET_DATA.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#354339]">
              {BOOKLET_DATA.description}
            </p>
            <p className="mt-3 text-base leading-relaxed font-medium text-[#2B4B38]">
              {BOOKLET_DATA.contextNote}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BOOKLET_DATA.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#8C5A3C] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#70462D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C5A3C]"
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                <span>Leer cartilla digital</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-xs text-[#5A6B5D]">
              Se abrirá en una nueva pestaña en su enlace original:{' '}
              <a
                href={BOOKLET_DATA.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#8C5A3C]/40 underline-offset-2 hover:text-[#4D301E]"
              >
                {BOOKLET_DATA.url}
              </a>
            </p>
          </div>
        </div>
      </section>

      <LlanosNatureDivider />

      {/* SECCIÓN 8: EXPERIENCIAS PEDAGÓGICAS */}
      <section id="experiencias" aria-labelledby="experiencias-title">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#6F4730]">
            08 · Secuencia de aula para niños y niñas de 4 a 6 años
          </p>
          <h2
            id="experiencias-title"
            className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
          >
            Experiencias pedagógicas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3E4E42]">
            Tres experiencias diseñadas como propuesta pedagógica del proyecto (no ejecutadas en campo),
            con acompañamiento permanente de las personas adultas y sin manipulación de residuos del suelo.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {EXPERIENCES_DATA.map((exp) => (
            <article
              key={exp.id}
              className="overflow-hidden rounded-2xl border border-[#DDD5C5] bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <div className="bg-[#EEF3EB] lg:col-span-5">
                  <ResilientImage
                    src={exp.imagePath}
                    alt={exp.imageAlt}
                    fallbackTitle={exp.title}
                    aspectClass="aspect-[4/3]"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#173A27] sm:text-2xl">
                      {exp.title}
                    </h3>

                    <div className="mt-4 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4">
                      <p className="flex items-center gap-2 text-xs font-semibold text-[#6F4730]">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>Propósito pedagógico</span>
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#354339]">{exp.purpose}</p>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="rounded-xl border border-[#E7E1D4] p-3.5">
                        <p className="text-xs font-semibold text-[#23533A]">Inicio</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#354339]">{exp.start}</p>
                      </div>
                      <div className="rounded-xl border border-[#E7E1D4] p-3.5">
                        <p className="text-xs font-semibold text-[#23533A]">Desarrollo</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#354339]">
                          {exp.development}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#E7E1D4] p-3.5">
                        <p className="text-xs font-semibold text-[#23533A]">Cierre</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#354339]">
                          {exp.closing}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#ECE6DA] pt-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#6F4730]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-[#6F4730]">Materiales</p>
                        <p className="mt-0.5 text-sm text-[#354339]">{exp.materials}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#23533A]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-[#23533A]">
                          Acompañamiento adulto
                        </p>
                        <p className="mt-0.5 text-sm text-[#354339]">{exp.adultGuidance}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
