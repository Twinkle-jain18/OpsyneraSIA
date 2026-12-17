import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight, Mail, ShieldCheck, Search, Globe, Zap, MapPin, BarChart2, Building2, Landmark, Monitor, Layers, Briefcase } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import OpsyneraLogo from './OpsyneraLogo';
import { services } from '../data/services';
import { industries } from '../data/industries';

const serviceIcons = {
  'strategic-risk-advisory': ShieldCheck,
  'due-diligence': Search,
  'osint-research': Globe,
  'cyber-digital-risk': Zap,
  'field-verification': MapPin,
  'corporate-intelligence': BarChart2,
};

const industryIcons = {
  Building2, Landmark, Monitor, Layers, Briefcase,
};

const MOBILE_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
];

const MOBILE_DROPDOWN_MENUS = [
  { key: 'services', to: '/services', label: 'Services' },
  { key: 'industries', to: '/industries', label: 'Industries' },
];

export default function Navbar({ onLogoClick, splashDone = true, isReload = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuKey, setMobileMenuKey] = useState(null);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [industriesDropdown, setIndustriesDropdown] = useState(false);
  const location = useLocation();

  const headerRef = useRef(null);
  const servicesTimeoutRef = useRef(null);
  const industriesTimeoutRef = useRef(null);
  const servicesHoverOpenAtRef = useRef(0);
  const industriesHoverOpenAtRef = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setServicesDropdown(false);
      setIndustriesDropdown(false);
      setMobileMenuKey(null);
    };
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeAll();
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    setMobileMenuKey(null);
    setServicesDropdown(false);
    setIndustriesDropdown(false);
  }, [location.pathname]);

  const mobileDropdownItems =
    mobileMenuKey === 'services'
      ? services.map((s) => ({
          key: s.id,
          to: `/services#${s.slug}`,
          hashId: s.slug,
          title: s.title,
          Icon: serviceIcons[s.id] || ShieldCheck,
        }))
      : industries.map((ind) => ({
          key: ind.id,
          to: `/industries#${ind.id}`,
          hashId: ind.id,
          title: ind.title,
          Icon: industryIcons[ind.icon] || Building2,
        }));

  const handleServicesEnter = () => {
    clearTimeout(servicesTimeoutRef.current);
    if (!servicesDropdown) servicesHoverOpenAtRef.current = Date.now();
    setServicesDropdown(true);
  };
  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => setServicesDropdown(false), 150);
  };

  const handleIndustriesEnter = () => {
    clearTimeout(industriesTimeoutRef.current);
    if (!industriesDropdown) industriesHoverOpenAtRef.current = Date.now();
    setIndustriesDropdown(true);
  };
  const handleIndustriesLeave = () => {
    industriesTimeoutRef.current = setTimeout(() => setIndustriesDropdown(false), 150);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_4px_20px_rgba(7,26,61,0.06)] border-b border-slate-200/80 pt-1.5 pb-0 md:py-3'
            : 'border-b border-slate-100 pt-2 pb-0 sm:pt-2.5 md:py-4'
        }`}
        role="banner"
      >
        <div className="site-container flex items-center justify-between gap-2 pb-1.5 md:pb-0">
          
          {/* Logo & Brand Identity */}
          <Link
            to="/"
            className="min-w-0 flex-shrink"
            aria-label="Opsynera Strategic Intelligence Advisory"
            onClick={() => onLogoClick?.()}
          >
            <OpsyneraLogo
              size={38}
              idPrefix="nav"
              hideForSplash={!splashDone}
              isReload={isReload}
            />
          </Link>

          {/* Right Navigation & Action Container */}
          <div className="hidden md:flex items-center gap-3.5 lg:gap-8 flex-shrink-0">
            <nav className="flex items-center gap-3.5 lg:gap-7 text-[13px] lg:text-[13.5px] font-semibold text-[#071A3D]" aria-label="Main Navigation">
            {/* Home */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-1.5 transition-colors ${
                  isActive ? 'text-[#071A3D] font-bold' : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#C49A6C] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* About */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative py-1.5 transition-colors ${
                  isActive ? 'text-[#071A3D] font-bold' : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  About
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#C49A6C] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Services with Dropdown */}
            <div
              className="relative flex items-center"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `py-2 pr-1 transition-colors ${
                    isActive || location.pathname.startsWith('/services')
                      ? 'text-[#071A3D] font-bold'
                      : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                  }`
                }
              >
                Services
              </NavLink>
              <button
                type="button"
                aria-label="Toggle Services menu"
                aria-expanded={servicesDropdown}
                onClick={() => {
                  if (servicesDropdown && Date.now() - servicesHoverOpenAtRef.current < 250) {
                    return;
                  }
                  setServicesDropdown((v) => !v);
                  setIndustriesDropdown(false);
                }}
                className="p-1.5 -mr-1 text-[#071A3D]/80 hover:text-[#071A3D] cursor-pointer"
              >
                <ChevronDown size={13} className={`transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-[#C49A6C]' : ''}`} />
              </button>

              <AnimatePresence>
                {servicesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full -left-12 lg:-left-20 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-[0_16px_40px_rgba(7,26,61,0.14)] border border-slate-100 p-3 z-50"
                  >
                    <div className="text-[10px] uppercase tracking-wider font-extrabold text-[#C49A6C] px-3 py-1.5 border-b border-slate-100 mb-1">
                      Our Advisory Services
                    </div>
                    {services.map((s) => {
                      const Icon = serviceIcons[s.id] || ShieldCheck;
                      return (
                        <Link
                          key={s.id}
                          to={`/services#${s.slug}`}
                          onClick={() => {
                            setServicesDropdown(false);
                            window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: s.slug } }));
                          }}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-md bg-[#071A3D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C49A6C] transition-colors mt-0.5">
                            <Icon size={14} className="text-[#C49A6C] group-hover:text-[#071A3D] transition-colors" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#071A3D] group-hover:text-[#071A3D] leading-tight">
                              {s.title}
                            </div>
                            <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {s.shortDesc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industries with Dropdown */}
            <div
              className="relative flex items-center"
              onMouseEnter={handleIndustriesEnter}
              onMouseLeave={handleIndustriesLeave}
            >
              <NavLink
                to="/industries"
                className={({ isActive }) =>
                  `py-2 pr-1 transition-colors ${
                    isActive || location.pathname.startsWith('/industries')
                      ? 'text-[#071A3D] font-bold'
                      : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                  }`
                }
              >
                Industries
              </NavLink>
              <button
                type="button"
                aria-label="Toggle Industries menu"
                aria-expanded={industriesDropdown}
                onClick={() => {
                  if (industriesDropdown && Date.now() - industriesHoverOpenAtRef.current < 250) {
                    return;
                  }
                  setIndustriesDropdown((v) => !v);
                  setServicesDropdown(false);
                }}
                className="p-1.5 -mr-1 text-[#071A3D]/80 hover:text-[#071A3D] cursor-pointer"
              >
                <ChevronDown size={13} className={`transition-transform duration-200 ${industriesDropdown ? 'rotate-180 text-[#C49A6C]' : ''}`} />
              </button>

              <AnimatePresence>
                {industriesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 lg:-left-20 lg:right-auto w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-[0_16px_40px_rgba(7,26,61,0.14)] border border-slate-100 p-3 z-50"
                  >
                    <div className="text-[10px] uppercase tracking-wider font-extrabold text-[#C49A6C] px-3 py-1.5 border-b border-slate-100 mb-1">
                      Sectors We Serve
                    </div>
                    {industries.map((ind) => {
                      const Icon = industryIcons[ind.icon] || Building2;
                      return (
                        <Link
                          key={ind.id}
                          to={`/industries#${ind.id}`}
                          onClick={() => {
                            setIndustriesDropdown(false);
                            window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: ind.id } }));
                          }}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-md bg-[#071A3D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C49A6C] transition-colors mt-0.5">
                            <Icon size={14} className="text-[#C49A6C] group-hover:text-[#071A3D] transition-colors" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#071A3D] group-hover:text-[#071A3D] leading-tight">
                              {ind.title}
                            </div>
                            <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {ind.description}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

            {/* Get in Touch Button */}
            <Link
              to="/contact"
              className="btn-gold text-xs px-4 lg:px-5 py-2 min-h-[38px] flex items-center gap-1.5 shadow-xs flex-shrink-0"
            >
              <Mail size={13} />
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Mobile Sub-Header Navigation Bar (< 768px) */}
        <div className="md:hidden relative border-t border-slate-100 bg-slate-50/85">
          <nav
            aria-label="Mobile Navigation"
            className="no-scrollbar max-w-[1280px] mx-auto flex items-center justify-between gap-1 px-2.5 sm:px-8 py-1 overflow-x-auto"
          >
            {MOBILE_LINKS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileMenuKey(null)}
                className={({ isActive }) =>
                  `px-2 py-1 min-h-[26px] rounded-md text-[10.5px] min-[390px]:text-[11px] leading-none whitespace-nowrap inline-flex items-center flex-shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#071A3D] text-white font-bold shadow-xs'
                      : 'text-[#071A3D]/85 font-semibold hover:bg-slate-200/70'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            {MOBILE_DROPDOWN_MENUS.map(({ key, to, label }) => {
              const isOpen = mobileMenuKey === key;
              const isRouteActive = location.pathname.startsWith(to);
              return (
                <div
                  key={key}
                  className={`inline-flex items-center rounded-md flex-shrink-0 transition-colors ${
                    isRouteActive || isOpen
                      ? 'bg-[#071A3D] text-white shadow-xs'
                      : 'text-[#071A3D]/85 hover:bg-slate-200/70'
                  }`}
                >
                  <NavLink
                    to={to}
                    onClick={() => setMobileMenuKey(null)}
                    className={({ isActive }) =>
                      `pl-2 pr-0.5 py-1 min-h-[26px] text-[10.5px] min-[390px]:text-[11px] leading-none whitespace-nowrap inline-flex items-center ${
                        isActive || isRouteActive ? 'font-bold' : 'font-semibold'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label={`Toggle ${label} menu`}
                    aria-expanded={isOpen}
                    onClick={() => setMobileMenuKey((prev) => (prev === key ? null : key))}
                    className="pl-0.5 pr-1.5 py-1 min-h-[26px] inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronDown
                      size={11}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#C49A6C]' : ''}`}
                    />
                  </button>
                </div>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileMenuKey(null)}
              className="inline-flex items-center justify-center gap-1 rounded-full bg-[#C49A6C] hover:bg-[#B5895E] text-[#071A3D] font-bold px-2.5 py-1 min-h-[26px] text-[10.5px] min-[390px]:text-[11px] leading-none whitespace-nowrap flex-shrink-0 shadow-xs transition-colors"
            >
              <Mail size={10} className="hidden min-[390px]:inline flex-shrink-0" />
              <span>Get in Touch</span>
            </Link>
          </nav>

          {/* Mobile Quick-Jump Dropdown Panels */}
          <AnimatePresence>
            {mobileMenuKey && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="absolute top-full left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-[0_14px_32px_rgba(7,26,61,0.14)] px-3 sm:px-6 py-2.5 max-h-[65dvh] overflow-y-auto"
              >
                <div className="max-w-[1280px] mx-auto">
                  <div className="text-[10px] uppercase tracking-wider font-extrabold text-[#C49A6C] px-2 py-1 border-b border-slate-100 mb-1.5">
                    {mobileMenuKey === 'services' ? 'Our Advisory Services' : 'Sectors We Serve'}
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {mobileDropdownItems.map(({ key, to, hashId, title, Icon }) => (
                      <Link
                        key={key}
                        to={to}
                        onClick={() => {
                          setMobileMenuKey(null);
                          window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: hashId } }));
                        }}
                        className="flex items-center justify-between gap-2.5 p-2 rounded-lg hover:bg-slate-50 active:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 rounded-md bg-[#071A3D] flex items-center justify-center flex-shrink-0">
                            <Icon size={13} className="text-[#C49A6C]" />
                          </div>
                          <span className="text-xs font-bold text-[#071A3D] truncate">{title}</span>
                        </div>
                        <ArrowRight size={13} className="text-[#C49A6C] flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
