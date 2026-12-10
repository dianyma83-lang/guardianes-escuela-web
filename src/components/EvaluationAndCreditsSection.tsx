import React from 'react';
import {
  ArrowUp,
  Award,
  Ban,
  BookMarked,
  ClipboardCheck,
  ExternalLink,
  Eye,
  FileSearch,
  Heart,
  ShieldAlert,
} from 'lucide-react';
import {
  ETHICAL_SAFETY_RULES,
  EVALUATION_DATA,
  PENDING_VERIFICATION_ITEMS,
  PROJECT_IDENTITY,
  REFERENCES_DATA,
} from '../data/projectData';
import { LlanosNatureDivider } from './IllustratedVisuals';

export const EvaluationAndCreditsSection: React.FC = () => {
  const scrollToTop = () => {
    const el = document.getElementById('inicio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="border-t border-[#E3DCCD] bg-[#F5F1E8]/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* SECCIÓN 9: EVALUACIÓN FORMATIVA */}
        <section id="evaluacion" aria-labelledby="evaluacion-title">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#6F4730]">
              09 · Orientación pedagógica de observación
            </p>
            <h2
              id="evaluacion-title"
              className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
            >
              Evaluación formativa
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3E4E42]">
              Esta guía presenta los aspectos cualitativos que la maestra observará durante las
              experiencias pedagógicas, entendida como acompañamiento respetuoso y no como prueba
              digital ni calificación numérica.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Criterios de observación en tabla visual accesible */}
            <article className="overflow-hidden rounded-2xl border border-[#DDD5C5] bg-white shadow-sm lg:col-span-7">
              <div className="border-b border-[#ECE6DA] bg-[#FAF7F0] px-6 py-4">
                <div className="flex items-center gap-3">
                  <Eye className="h-5 w-5 text-[#23533A]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-[#173A27]">
                    Criterios de observación docente
                  </h3>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#ECE6DA] bg-[#FCFBF7] text-xs font-semibold text-[#5A6B5D]">
                      <th scope="col" className="w-14 px-6 py-3">
                        N.º
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Aspecto observado en la experiencia infantil
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE6DA]">
                    {EVALUATION_DATA.criteria.map((criterion, index) => (
                      <tr key={criterion} className="hover:bg-[#FAF7F0]/60">
                        <td className="px-6 py-4 text-sm font-semibold text-[#23533A] tabular-nums">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 text-[15px] leading-relaxed text-[#253329]">
                          {criterion}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            {/* Evidencias y Acompañamiento */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#173A27]">
                    Evidencias de aprendizaje
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#354339]">
                  {EVALUATION_DATA.evidences.map((evidence) => (
                    <li key={evidence} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#23533A]"
                        aria-hidden="true"
                      />
                      <span>{evidence}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-2xl border border-[#BFD5C2] bg-[#EAF3EA] p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#23533A] text-white">
                    <Heart className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#173A27]">
                    Acompañamiento pedagógico
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#243B2B]">
                  {EVALUATION_DATA.accompaniment}
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CUIDADO ÉTICO Y SEGURIDAD INFANTIL */}
        <section
          aria-labelledby="cuidado-etico-title"
          className="mt-12 rounded-2xl border border-[#D4B9A5] bg-[#FDF7F2] p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8C5A3C] text-white">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="cuidado-etico-title"
                className="font-display text-2xl font-semibold text-[#4D301E]"
              >
                Cuidado ético y seguridad infantil
              </h3>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3B2B20]">
                La participación infantil se realizará exclusivamente mediante observación y
                exploración de materiales limpios y seguros.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-[#6F4730]">
              Límites de seguridad y cuidado para los niños y las niñas:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {ETHICAL_SAFETY_RULES.map((rule) => (
                <div
                  key={rule}
                  className="flex items-start gap-3 rounded-xl border border-[#E5D3C5] bg-white p-4"
                >
                  <Ban className="mt-0.5 h-5 w-5 shrink-0 text-[#9B3B2B]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed font-medium text-[#2F241D]">{rule}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 rounded-xl border border-[#E5D3C5] bg-white px-5 py-3.5 text-sm font-semibold text-[#4D301E]">
            Estas tareas corresponden a las personas adultas y a la institución.
          </p>
        </section>

        <LlanosNatureDivider />

        {/* DATOS PENDIENTES Y VERIFICACIÓN */}
        <section aria-labelledby="pendientes-title" className="mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 text-[#6F4730]">
              <FileSearch className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-semibold">Transparencia académica del caso C04</p>
            </div>
            <h2
              id="pendientes-title"
              className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
            >
              Datos pendientes y verificación
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#3E4E42]">
              En coherencia con la ficha académica original, los siguientes aspectos no se completan
              con suposiciones y permanecen registrados como datos por verificar en caso de
              contextualización real:
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {PENDING_VERIFICATION_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#DDD5C5] bg-white px-5 py-4"
              >
                <p className="text-sm leading-relaxed text-[#2D3B31]">{item.label}</p>
                <span className="shrink-0 text-xs font-semibold text-[#8A5F16]">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECCIÓN 10: CRÉDITOS Y REFERENCIAS */}
        <section id="creditos" aria-labelledby="creditos-title">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#6F4730]">
              10 · Sustento normativo y autoría académica
            </p>
            <h2
              id="creditos-title"
              className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
            >
              Créditos y referencias
            </h2>
          </div>

          {/* Referencias */}
          <article className="mt-8 rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                <BookMarked className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#173A27]">
                Referencias documentales y normativas
              </h3>
            </div>

            <ol className="mt-6 divide-y divide-[#ECE6DA]">
              {REFERENCES_DATA.map((ref) => (
                <li key={ref.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <p className="text-[15px] leading-relaxed text-[#28362C]">
                      <span className="mr-2 font-semibold text-[#23533A] tabular-nums">
                        {ref.id}.
                      </span>
                      <span className="font-semibold">{ref.citation}</span>{' '}
                      <span className="italic">{ref.title}</span>
                    </p>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-[#C6D4C4] bg-[#F3F8F3] px-3.5 py-2 text-xs font-semibold text-[#1E3F2B] whitespace-nowrap transition-colors hover:bg-[#E1EDE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
                    >
                      <span>Consultar fuente</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </article>

          {/* Créditos de elaboración */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5EFE2] text-[#6F4730]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  Créditos de elaboración
                </h3>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-[#6F4730]">Institución</dt>
                  <dd className="mt-0.5 font-medium text-[#1F2D24]">
                    {PROJECT_IDENTITY.institution}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#6F4730]">Programa</dt>
                  <dd className="mt-0.5 font-medium text-[#1F2D24]">{PROJECT_IDENTITY.program}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#6F4730]">Asignatura</dt>
                  <dd className="mt-0.5 font-medium text-[#1F2D24]">{PROJECT_IDENTITY.subject}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#6F4730]">Equipo y caso</dt>
                  <dd className="mt-0.5 font-medium text-[#1F2D24]">
                    {PROJECT_IDENTITY.group} · {PROJECT_IDENTITY.caseCode}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-[#ECE6DA] pt-4">
                <p className="text-xs font-semibold text-[#6F4730]">Integrantes del Grupo 8</p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-[#28362C] sm:grid-cols-2">
                  {PROJECT_IDENTITY.members.map((member) => (
                    <li key={member} className="font-medium">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  Créditos de productos
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#354339]">
                  <li>
                    <strong className="font-semibold text-[#173A27]">Proyecto y contenidos: </strong>
                    Grupo 8.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#173A27]">Canción: </strong>
                    Nuestra escuela quiere brillar (Suno).
                  </li>
                  <li>
                    <strong className="font-semibold text-[#173A27]">Cartilla: </strong>
                    Las cinco maestras llaneras y la escuela que quería brillar.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#173A27]">Ilustraciones: </strong>
                    Ilustraciones originales generadas específicamente para este sitio web educativo.
                  </li>
                </ul>
              </div>

              <div className="mt-6 border-t border-[#ECE6DA] pt-4">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#23533A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23533A]"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Regresar al inicio</span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </div>

      {/* Pie de página editorial limpio */}
      <footer className="border-t border-[#DDD5C5] bg-[#FAF7F0] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#556358] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            {PROJECT_IDENTITY.title} · {PROJECT_IDENTITY.institution} · {PROJECT_IDENTITY.group}
          </p>
          <p>Ejercicio académico sobre el caso ficticio C04 · Sin fines comerciales</p>
        </div>
      </footer>
    </div>
  );
};
