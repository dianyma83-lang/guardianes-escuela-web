import React, { useState } from 'react';
import { Leaf, ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  aspectClass?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-[#EAF2E8] via-[#FAF7F0] to-[#F5E7C6] p-6 text-center border border-[#D9E2D5]`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#23533A]/10 text-[#23533A]">
          <Leaf className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-[#1F2D24]">{fallbackTitle}</p>
        <p className="inline-flex items-center gap-1.5 text-xs text-[#556358]">
          <ImageOff className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ilustración educativa no disponible temporalmente</span>
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const LlanosNatureDivider: React.FC = () => (
  <div className="my-12 flex items-center justify-center gap-4 text-[#2F6B4B]/40" aria-hidden="true">
    <div className="h-px flex-1 bg-[#D8D0C0]" />
    <svg width="88" height="24" viewBox="0 0 88 24" fill="none" className="shrink-0">
      <path
        d="M8 16C14 16 17 8 24 8C31 8 34 16 40 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M48 16C54 16 57 8 64 8C71 8 74 16 80 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M44 4C46.5 7 47 10.5 44 14C41 10.5 41.5 7 44 4Z"
        fill="#2F6B4B"
        fillOpacity="0.45"
      />
      <circle cx="24" cy="14" r="2" fill="#D89E28" fillOpacity="0.6" />
      <circle cx="64" cy="14" r="2" fill="#D89E28" fillOpacity="0.6" />
    </svg>
    <div className="h-px flex-1 bg-[#D8D0C0]" />
  </div>
);

export const ColombianBinsVisual: React.FC = () => {
  const bins = [
    {
      name: 'Recipiente Blanco',
      subtitle: 'Residuos aprovechables',
      items: 'Papel, cartón, plástico, vidrio y metales limpios y secos.',
      bodyColor: '#FFFFFF',
      lidColor: '#E5E7EB',
      strokeColor: '#6B7280',
      textAccent: 'text-[#1F2D24]',
      headerBg: 'bg-[#F5F5F4]',
      symbol: (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="16" y="18" width="32" height="38" rx="4" fill="#FFFFFF" stroke="#4B5563" strokeWidth="2" />
          <rect x="13" y="13" width="38" height="6" rx="2.5" fill="#E5E7EB" stroke="#4B5563" strokeWidth="2" />
          <path d="M27 13V10C27 8.9 27.9 8 29 8H35C36.1 8 37 8.9 37 10V13" stroke="#4B5563" strokeWidth="2" />
          <path d="M25 36L29 29L33 36M39 36L35 43H29M25 36L28 43" stroke="#23533A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    },
    {
      name: 'Recipiente Verde',
      subtitle: 'Residuos orgánicos aprovechables',
      items: 'Restos de comida y jardinería.',
      bodyColor: '#2F6B4B',
      lidColor: '#23533A',
      strokeColor: '#173A27',
      textAccent: 'text-[#173A27]',
      headerBg: 'bg-[#E8F2EA]',
      symbol: (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="16" y="18" width="32" height="38" rx="4" fill="#2F6B4B" stroke="#173A27" strokeWidth="2" />
          <rect x="13" y="13" width="38" height="6" rx="2.5" fill="#23533A" stroke="#173A27" strokeWidth="2" />
          <path d="M27 13V10C27 8.9 27.9 8 29 8H35C36.1 8 37 8.9 37 10V13" stroke="#173A27" strokeWidth="2" />
          <path d="M26 42C26 34 32 28 39 28C39 35 34 42 26 42Z" fill="#F6D98B" />
          <path d="M26 42L34 34" stroke="#173A27" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'Recipiente Negro',
      subtitle: 'Residuos no aprovechables',
      items: 'Materiales que no pueden reciclarse ni aprovecharse biológicamente.',
      bodyColor: '#2B2D2F',
      lidColor: '#181A1B',
      strokeColor: '#111315',
      textAccent: 'text-[#1F2D24]',
      headerBg: 'bg-[#ECEAE4]',
      symbol: (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="16" y="18" width="32" height="38" rx="4" fill="#2B2D2F" stroke="#111315" strokeWidth="2" />
          <rect x="13" y="13" width="38" height="6" rx="2.5" fill="#181A1B" stroke="#111315" strokeWidth="2" />
          <path d="M27 13V10C27 8.9 27.9 8 29 8H35C36.1 8 37 8.9 37 10V13" stroke="#111315" strokeWidth="2" />
          <path d="M26 32L38 44M38 32L26 44" stroke="#FAF7F0" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {bins.map((bin) => (
        <div
          key={bin.name}
          className="flex flex-col rounded-2xl border border-[#DDD5C5] bg-white p-6 shadow-sm"
        >
          <div className={`mb-4 flex items-center gap-4 rounded-xl p-4 ${bin.headerBg}`}>
            <div className="shrink-0">{bin.symbol}</div>
            <div>
              <h4 className={`font-display text-lg font-semibold ${bin.textAccent}`}>{bin.name}</h4>
              <p className="text-sm font-medium text-[#47564B]">{bin.subtitle}</p>
            </div>
          </div>
          <p className="text-[15px] leading-relaxed text-[#354339]">{bin.items}</p>
        </div>
      ))}
    </div>
  );
};

export const CompostingCycleVisual: React.FC = () => (
  <div className="rounded-2xl border border-[#D8E2D4] bg-[#F4F8F2] p-6">
    <h4 className="font-display text-lg font-semibold text-[#1E3F2B]">
      Proceso natural controlado de descomposición orgánica
    </h4>
    <p className="mt-1 text-sm text-[#495B4E]">
      Representación esquemática del aprovechamiento biológico de restos orgánicos:
    </p>
    <div className="mt-5 grid grid-cols-1 items-center gap-4 sm:grid-cols-3">
      <div className="flex flex-col items-center rounded-xl border border-[#DCE5D8] bg-white p-4 text-center">
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <path d="M18 42C18 30 28 20 42 20C42 32 33 42 18 42Z" fill="#5D9A6B" />
          <path d="M18 42L33 28" stroke="#1E3F2B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="44" cy="40" r="8" fill="#D89E28" fillOpacity="0.85" />
          <path d="M44 32C44 29 46 27 48 26" stroke="#6F4730" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="mt-2 text-sm font-semibold text-[#1F2D24]">1. Restos orgánicos</p>
        <p className="mt-1 text-xs leading-relaxed text-[#526256]">
          Restos de alimentos y hojas secas del jardín.
        </p>
      </div>

      <div className="flex flex-col items-center rounded-xl border border-[#DCE5D8] bg-white p-4 text-center">
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <circle cx="32" cy="32" r="16" fill="#E9F2E7" stroke="#2F6B4B" strokeWidth="2" />
          <circle cx="26" cy="28" r="3" fill="#2F6B4B" />
          <circle cx="37" cy="27" r="2.5" fill="#8C5A3C" />
          <circle cx="33" cy="38" r="3.5" fill="#5D9A6B" />
          <path d="M16 18C20 14 25 14 28 16" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          <path d="M46 46C43 50 38 50 35 48" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="mt-2 text-sm font-semibold text-[#1F2D24]">2. Acción biológica</p>
        <p className="mt-1 text-xs leading-relaxed text-[#526256]">
          Microorganismos trabajando con oxígeno y humedad adecuados.
        </p>
      </div>

      <div className="flex flex-col items-center rounded-xl border border-[#DCE5D8] bg-white p-4 text-center">
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <path d="M12 46C16 36 24 34 32 34C40 34 48 36 52 46H12Z" fill="#7C5238" />
          <path d="M32 34V19" stroke="#23533A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 24C26 24 23 20 23 16C28 16 32 19 32 24Z" fill="#4E8B63" />
          <path d="M32 21C38 21 41 17 41 13C36 13 32 16 32 21Z" fill="#6AA87C" />
        </svg>
        <p className="mt-2 text-sm font-semibold text-[#1F2D24]">3. Compost</p>
        <p className="mt-1 text-xs leading-relaxed text-[#526256]">
          Material natural empleado para mejorar la calidad del suelo.
        </p>
      </div>
    </div>
  </div>
);

export const MaterialSampleVisuals: React.FC = () => {
  const samples = [
    {
      label: 'Hojas secas',
      kind: 'Orgánico',
      bg: 'bg-[#F4EFE2]',
      icon: (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path d="M12 36C12 22 22 12 36 12C36 26 26 36 12 36Z" fill="#C98A32" />
          <path d="M12 36L28 20" stroke="#7A4E1D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: 'Papel limpio',
      kind: 'Aprovechable',
      bg: 'bg-[#EEF3EC]',
      icon: (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path d="M14 10H29L35 16V38H14V10Z" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <path d="M29 10V16H35" stroke="#475569" strokeWidth="2" />
          <path d="M19 23H30M19 29H27" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: 'Cartón seco',
      kind: 'Aprovechable',
      bg: 'bg-[#F3EBE1]',
      icon: (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="10" y="16" width="28" height="20" rx="2" fill="#C79A6B" stroke="#7C5238" strokeWidth="2" />
          <path d="M10 22H38M24 16V22" stroke="#7C5238" strokeWidth="2" />
        </svg>
      ),
    },
    {
      label: 'Plástico limpio',
      kind: 'Aprovechable',
      bg: 'bg-[#EAF2F4]',
      icon: (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="20" y="8" width="8" height="4" rx="1" fill="#3B82F6" />
          <path d="M18 14H30L32 20V38C32 39.1 31.1 40 30 40H18C16.9 40 16 39.1 16 38V20L18 14Z" fill="#DCEEFB" stroke="#3B82F6" strokeWidth="2" />
          <path d="M16 25H32" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {samples.map((item) => (
        <div
          key={item.label}
          className={`flex flex-col items-center rounded-xl border border-[#DDD5C5] ${item.bg} p-4 text-center`}
        >
          {item.icon}
          <span className="mt-2 text-sm font-semibold text-[#1F2D24]">{item.label}</span>
          <span className="mt-0.5 text-xs text-[#556358]">{item.kind}</span>
        </div>
      ))}
    </div>
  );
};
