import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';

export default function OpsyneraLogo({
  dark = false,
  size = 42,
  showSubtitle = true,
  className = "",
  idPrefix,
  hideForSplash = false,
  isReload = false,
}) {
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 min-w-0 max-w-full select-none ${className}`}>
      {/* Company Official Crest Container */}
      <div
        id={idPrefix ? `${idPrefix}-logo-crest` : undefined}
        className="rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-105 shadow-sm overflow-hidden"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: '#071A3D',
          border: '1px solid rgba(244, 179, 35, 0.4)',
          opacity: hideForSplash ? 0 : 1,
          transition: 'opacity 0.2s ease',
        }}
      >
        <img
          src={logoImg}
          alt="Opsynera Logo"
          className="w-full h-full object-contain"
          style={{ mixBlendMode: 'screen', transform: 'scale(1.15)' }}
          onError={(e) => {
            // Fallback to public path if needed
            e.currentTarget.src = '/logo.png';
          }}
        />
      </div>

      {/* Typography */}
      <div
        id={idPrefix ? `${idPrefix}-logo-text` : undefined}
        className="flex flex-col justify-center min-w-0"
        style={{
          opacity: hideForSplash ? 0 : 1,
          transition: isReload ? 'opacity 0.65s ease' : 'opacity 0.2s ease',
        }}
      >
        <span
          id={idPrefix ? `${idPrefix}-logo-title` : undefined}
          className={`font-heading font-black tracking-[0.14em] md:tracking-[0.12em] lg:tracking-[0.18em] text-[14px] sm:text-[16px] lg:text-[17px] leading-tight truncate ${
            dark ? 'text-white' : 'text-[#071A3D]'
          }`}
        >
          OPSYNERA
        </span>
        {showSubtitle && (
          <span
            className={`text-[8.5px] md:text-[8.5px] lg:text-[9.5px] font-bold tracking-[0.07em] sm:tracking-[0.09em] md:tracking-[0.05em] lg:tracking-[0.14em] uppercase leading-tight mt-0.5 sm:mt-1 truncate ${
              dark ? 'text-[#C49A6C]' : 'text-[#071A3D]/70'
            }`}
          >
            Strategic Intelligence Advisory
          </span>
        )}
      </div>
    </div>
  );
}
