import React from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { PRAE_DATA } from '../data/projectData';
import {
  ColombianBinsVisual,
  CompostingCycleVisual,
  LlanosNatureDivider,
  MaterialSampleVisuals,
} from './IllustratedVisuals';

export const ScienceAndPraeSection: React.FC = () => {
  return (
    <div className="border-t border-[#E3DCCD] bg-[#F5F1E8]/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* SECCIÓN 4: FUNDAMENTACIÓN CIENTÍFICA Y PEDAGÓGICA */}
        <section id="fundamentacion" aria-labelledby="fundamentacion-title">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#6F4730]">
              04 · Bases ambientales y educativas
            </p>
            <h2
              id="fundamentacion-title"
              className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
            >
              Fundamentación científica y pedagógica
            </h2>
          </div>

          {/* 1. Qué son los residuos sólidos + materiales */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  ¿Qué son los residuos sólidos?
                </h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-[#354339]">
                Los residuos sólidos son materiales que se descartan después de su uso. Para esta
                propuesta se abordará su clasificación según sus características y posibilidades de
                manejo.
              </p>
            </article>

            <div className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-[#173A27]">
                Ejemplos de materiales limpios abordados en la propuesta
              </h3>
              <p className="mt-1 mb-4 text-sm text-[#4F5F53]">
                Reconocimiento sensorial de materiales secos, limpios y seguros apropiados para la primera infancia.
              </p>
              <MaterialSampleVisuals />
            </div>
          </div>

          {/* 2. Código nacional de colores en Colombia */}
          <article className="mt-8 rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm sm:p-8">
            <div className="max-w-3xl">
              <h3 className="font-display text-xl font-semibold text-[#173A27] sm:text-2xl">
                Código nacional de colores en Colombia
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3E4E42]">
                Referencia nacional vigente para la separación en la fuente de residuos sólidos en tres recipientes diferenciados:
              </p>
            </div>

            <div className="mt-6">
              <ColombianBinsVisual />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-[#E5D3A7] bg-[#FDF7E7] p-4">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5F16]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#4E3912]">
                  <strong className="font-semibold">Advertencia importante: </strong>
                  no todo material puede reciclarse en cualquier condición. Su aprovechamiento depende
                  de la separación y de los sistemas disponibles.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#DDD5C5] bg-[#FAF7F0] p-4">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#6F4730]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#463B2F]">
                  <strong className="font-semibold">Pendiente de verificar: </strong>
                  la disponibilidad, cantidad, ubicación y estado actual de los recipientes según el código de colores en el centro infantil del caso C04.
                </p>
              </div>
            </div>
          </article>

          {/* 3. Residuos orgánicos + Evitar acumulación */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-8">
              <h3 className="font-display text-xl font-semibold text-[#173A27]">
                ¿Qué sucede con los residuos orgánicos?
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#354339]">
                Los residuos orgánicos, como restos de alimentos y hojas, pueden descomponerse por
                acción de microorganismos.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#354339]">
                Cuando esa descomposición se realiza de manera biológica y controlada, con
                condiciones adecuadas de oxígeno y humedad, puede producir compost, un material que
                se utiliza para mejorar el suelo.
              </p>

              <div className="mt-6">
                <CompostingCycleVisual />
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  ¿Por qué debemos evitar la acumulación de residuos?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#354339]">
                  La acumulación de residuos sin manejo adecuado puede afectar la limpieza y el uso
                  de los espacios compartidos.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-[#D4C7B2] bg-[#FAF5EB] p-4">
                <div className="flex items-center gap-2.5 text-[#23533A]">
                  <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h4 className="font-display text-base font-semibold">Aplicación pedagógica</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#354339]">
                  Con niños y niñas de 4 a 6 años se explorarán materiales limpios y seguros para
                  reconocer, comparar y clasificar.
                </p>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[#6F4730]">
                  No se manipularán residuos encontrados en el suelo ni se afirmará que todos los
                  materiales son reciclables.
                </p>
              </div>
            </article>
          </div>

          {/* 4. Justificación pedagógica */}
          <article className="mt-8 rounded-2xl border border-[#BFD5C2] bg-[#EAF3EA] p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#23533A] text-white sm:flex">
                <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  Justificación pedagógica
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 text-[15px] leading-relaxed text-[#253B2C] md:grid-cols-2">
                  <div className="space-y-3">
                    <p>
                      La propuesta parte de una situación cercana a la vida cotidiana: el cuidado de
                      los espacios donde los niños y las niñas juegan y aprenden.
                    </p>
                    <p>
                      Mediante observación, conversación, clasificación de materiales limpios, música,
                      cuento y expresión artística, podrán reconocer diferencias entre materiales y
                      comunicar ideas sobre el cuidado del entorno.
                    </p>
                    <p>Estas experiencias respetan sus edades y posibilidades.</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-medium text-[#173A27]">
                      La limpieza, recolección y gestión institucional de residuos son
                      responsabilidades de las personas adultas.
                    </p>
                    <p>
                      La educación ambiental se entiende como un proceso participativo para comprender
                      situaciones del contexto y construir respuestas responsables.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </section>

        <LlanosNatureDivider />

        {/* SECCIÓN 5: PROPUESTA PRAE */}
        <section id="prae" aria-labelledby="prae-title">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#6F4730]">
                05 · Proyecto Ambiental Escolar simulado
              </p>
              <h2
                id="prae-title"
                className="mt-2 font-display text-2xl font-semibold text-[#173A27] text-balance sm:text-3xl"
              >
                Propuesta PRAE
              </h2>
            </div>

            <div className="rounded-xl border border-[#DFC68E] bg-[#FDF5E2] px-4 py-3 text-sm font-medium text-[#5F410E]">
              {PRAE_DATA.simulationNote}
            </div>
          </div>

          {/* Cabecera del PRAE */}
          <div className="mt-8 rounded-2xl border border-[#23533A]/20 bg-[#23533A] p-6 text-white shadow-sm sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#F6D98B]">
              Nombre de la propuesta PRAE
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              {PRAE_DATA.name}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/15 pt-5 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#F6D98B]">Eje articulador</p>
                <p className="mt-1 text-base leading-relaxed text-[#EEF5EF]">{PRAE_DATA.axis}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F6D98B]">Problemática de partida</p>
                <p className="mt-1 text-base leading-relaxed text-[#EEF5EF]">{PRAE_DATA.problem}</p>
              </div>
            </div>
          </div>

          {/* Objetivos */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EA] text-[#23533A]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  Objetivo general
                </h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-[#354339]">
                {PRAE_DATA.generalObjective}
              </p>
            </article>

            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-7">
              <h3 className="font-display text-xl font-semibold text-[#173A27]">
                Objetivos específicos
              </h3>
              <ol className="mt-4 space-y-3">
                {PRAE_DATA.specificObjectives.map((obj, idx) => (
                  <li key={obj} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#354339]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EAF2EA] text-xs font-bold text-[#23533A] tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>

          {/* Acciones propuestas y Responsables */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-6">
              <h3 className="font-display text-xl font-semibold text-[#173A27]">
                Acciones propuestas
              </h3>
              <p className="mt-1 text-xs font-medium text-[#6F4730]">
                Acciones diseñadas como propuesta académica (no ejecutadas)
              </p>
              <ul className="mt-4 space-y-3">
                {PRAE_DATA.proposedActions.map((action) => (
                  <li key={action} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#354339]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6B4B]" aria-hidden="true" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm lg:col-span-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5EFE2] text-[#6F4730]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#173A27]">
                  Responsables institucionales
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {PRAE_DATA.responsibles.map((resp) => (
                  <div
                    key={resp.role}
                    className="rounded-xl border border-[#ECE6DA] bg-[#FAF7F0] p-3.5"
                  >
                    <p className="text-sm font-semibold text-[#173A27]">{resp.role}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#46564A]">{resp.detail}</p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed font-medium text-[#23533A]">
                {PRAE_DATA.childrenRoleNote}
              </p>
            </article>
          </div>

          {/* Objetivo de aprendizaje infantil */}
          <article className="mt-8 rounded-2xl border border-[#DFCBB3] bg-[#FBF4E8] p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8C5A3C] text-white sm:flex">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#4D301E]">
                  Objetivo de aprendizaje infantil (4 a 6 años)
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#2D241C]">
                  {PRAE_DATA.learningObjective}
                </p>
              </div>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
};
