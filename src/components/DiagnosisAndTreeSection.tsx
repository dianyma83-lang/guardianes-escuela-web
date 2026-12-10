import React from 'react';
import { AlertCircle, ClipboardList, HelpCircle, Search, Sprout } from 'lucide-react';
import { CEPAL_TREE_DATA, DIAGNOSIS_DATA } from '../data/projectData';
import { LlanosNatureDivider } from './IllustratedVisuals';

export const DiagnosisAndTreeSection: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* SECCIÓN 2: DIAGNÓSTICO AMBIENTAL */}
      <section id="diagnostico" aria-labelledby="diagnostico-title">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#6F4730]">02 · Análisis inicial del caso C04</p>
          <h2
            id="diagnostico-title"
            className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
          >
            Diagnóstico ambiental
          </h2>
        </div>

        {/* Problema central */}
        <div className="mt-8 rounded-2xl border border-[#D4C7B2] bg-[#F7F1E5] p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8C5A3C]/15 text-[#6F4730]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#4D301E]">
                Problema central identificado en el caso
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#2D241C]">
                {DIAGNOSIS_DATA.centralProblem}
              </p>
            </div>
          </div>
        </div>

        {/* Tres apartados: Qué sabemos / Qué falta verificar / Cómo se podría verificar */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="flex flex-col rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#173A27]">¿Qué sabemos?</h3>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-[#354339]">
              {DIAGNOSIS_DATA.whatWeKnow}
            </p>
            <p className="mt-auto pt-5 text-xs font-medium text-[#5A6B5D]">
              Fuente: ficha académica del caso ficticio C04.
            </p>
          </article>

          <article className="flex flex-col rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF2DC] text-[#8A5F16]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#173A27]">
                ¿Qué falta verificar?
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#354339]">
              {DIAGNOSIS_DATA.whatNeedsVerification.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A5F16]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-xs font-semibold text-[#8A5F16]">
              Estado: Pendiente de verificar · Información no suministrada en el caso.
            </p>
          </article>

          <article className="flex flex-col rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#173A27]">
                ¿Cómo se podría verificar?
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#354339]">
              {DIAGNOSIS_DATA.howToVerify.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#23533A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-xs leading-relaxed font-medium text-[#5A4835]">
              {DIAGNOSIS_DATA.verificationDisclaimer}
            </p>
          </article>
        </div>

        {/* Pregunta orientadora infantil */}
        <div className="mt-8 rounded-2xl border border-[#BFD5C2] bg-[#EAF3EA] p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#23533A] text-[#F6D98B]">
              <Sprout className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#23533A]">
                Pregunta orientadora para niños y niñas de 4 a 6 años
              </p>
              <p className="mt-2 font-display text-xl leading-snug font-medium text-[#143322] sm:text-2xl">
                {DIAGNOSIS_DATA.guidingQuestion}
              </p>
            </div>
          </div>
        </div>
      </section>

      <LlanosNatureDivider />

      {/* SECCIÓN 3: ÁRBOL DE PROBLEMAS – METODOLOGÍA CEPAL */}
      <section id="arbol" aria-labelledby="arbol-title">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#6F4730]">03 · Relaciones causa y efecto</p>
          <h2
            id="arbol-title"
            className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
          >
            Árbol de problemas – Metodología CEPAL
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3E4E42]">
            Representación visual del análisis de causas de fondo, problema central, causas directas y
            efectos asociados al caso C04, conservando fielmente cada relación lógica.
          </p>
        </div>

        {/* Explicación de las partes del árbol */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CEPAL_TREE_DATA.partExplanations.map((item) => (
            <div
              key={item.part}
              className="rounded-xl border border-[#DDD5C5] bg-white p-4"
            >
              <h3 className="text-sm font-semibold text-[#173A27]">{item.part}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#46564A]">{item.meaning}</p>
            </div>
          ))}
        </div>

        {/* Árbol visual ilustrado CEPAL */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#D4CCB9] bg-[#FCFBF7] p-5 shadow-sm sm:p-8">
          {/* COPA: EFECTOS */}
          <div className="relative rounded-2xl border border-[#BFD7C2] bg-[#EAF4EA] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#173A27] sm:text-xl">
                Copa del árbol · Efectos
              </h3>
              <span className="text-xs font-semibold text-[#2E5D41]">
                Consecuencias sobre los espacios compartidos
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CEPAL_TREE_DATA.effects.map((effect) => (
                <div
                  key={effect.number}
                  className="flex flex-col justify-between rounded-xl border border-[#C6DBC8] bg-white p-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#23533A]">Efecto {effect.number}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#243228]">
                      {effect.text}
                    </p>
                  </div>
                  {effect.status && (
                    <p className="mt-3 text-xs font-semibold text-[#8A5F16]">
                      Estado: {effect.status}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Conector ilustrado Copa -> Ramas */}
          <div className="flex justify-center py-2" aria-hidden="true">
            <svg width="260" height="36" viewBox="0 0 260 36" fill="none">
              <path d="M130 34V4" stroke="#6F4730" strokeWidth="6" strokeLinecap="round" />
              <path d="M130 22L48 6" stroke="#6F4730" strokeWidth="4" strokeLinecap="round" />
              <path d="M130 22L212 6" stroke="#6F4730" strokeWidth="4" strokeLinecap="round" />
              <path d="M48 6L42 12M212 6L218 12" stroke="#2F6B4B" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          {/* RAMAS: CAUSAS DIRECTAS */}
          <div className="rounded-2xl border border-[#DFCBB3] bg-[#FBF4E8] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#5C3924] sm:text-xl">
                Ramas del árbol · Causas directas
              </h3>
              <span className="text-xs font-semibold text-[#7A4E32]">
                Situaciones inmediatas que originan la acumulación
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CEPAL_TREE_DATA.directCauses.map((cause) => (
                <div
                  key={cause.number}
                  className="rounded-xl border border-[#E5D3BD] bg-white p-4"
                >
                  <p className="text-xs font-semibold text-[#7A4E32]">
                    Causa directa {cause.number}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#2F251D]">{cause.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conector ilustrado Ramas -> Tronco */}
          <div className="flex justify-center py-1" aria-hidden="true">
            <svg width="160" height="32" viewBox="0 0 160 32" fill="none">
              <path d="M80 30V2" stroke="#6F4730" strokeWidth="12" strokeLinecap="round" />
              <path d="M80 18L36 4" stroke="#6F4730" strokeWidth="5" strokeLinecap="round" />
              <path d="M80 18L124 4" stroke="#6F4730" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* TRONCO: PROBLEMA CENTRAL */}
          <div className="mx-auto max-w-2xl rounded-2xl border-2 border-[#6F4730] bg-[#7D5137] p-6 text-center text-[#FAF7F0] shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-[#F6D98B]">
              Tronco del árbol · Problema central
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
              {CEPAL_TREE_DATA.centralProblem}
            </h3>
          </div>

          {/* Conector ilustrado Tronco -> Raíces */}
          <div className="flex justify-center py-1" aria-hidden="true">
            <svg width="280" height="42" viewBox="0 0 280 42" fill="none">
              <path d="M140 2V18" stroke="#6F4730" strokeWidth="14" />
              <path d="M140 14C115 24 72 28 36 38" stroke="#6F4730" strokeWidth="5" strokeLinecap="round" />
              <path d="M140 16V39" stroke="#6F4730" strokeWidth="6" strokeLinecap="round" />
              <path d="M140 14C165 24 208 28 244 38" stroke="#6F4730" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* RAÍCES: CAUSAS DE FONDO */}
          <div className="rounded-2xl border border-[#CBB8A0] bg-[#EFE6D7] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#4D3220] sm:text-xl">
                Raíces del árbol · Causas de fondo
              </h3>
              <span className="text-xs font-semibold text-[#6F4730]">
                Condiciones institucionales y organizativas de base
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CEPAL_TREE_DATA.rootCauses.map((root) => (
                <div
                  key={root.number}
                  className="rounded-xl border border-[#D7C6B0] bg-white p-4"
                >
                  <p className="text-xs font-semibold text-[#6F4730]">
                    Causa de fondo {root.number}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#2E241C]">{root.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
