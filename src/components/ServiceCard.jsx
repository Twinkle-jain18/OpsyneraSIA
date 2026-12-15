import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Search, Globe, Zap, MapPin, BarChart2, ShieldAlert } from 'lucide-react';

const iconMap = {
  'strategic-risk-advisory': ShieldCheck,
  'due-diligence': Search,
  'osint-research': Globe,
  'cyber-digital-risk': ShieldAlert,
  'field-verification': MapPin,
  'corporate-intelligence': BarChart2,
};

export default function ServiceCard({ service, index }) {
  const Icon = iconMap[service.id] || ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      viewport={{ once: true }}
      className="card-hover w-full h-full bg-white border border-slate-200/90 rounded-2xl shadow-xs hover:border-[#C49A6C] active:scale-[0.99] active:border-[#C49A6C] transition-all duration-200 group relative"
    >
      <Link
        to={`/services#${service.slug}`}
        onClick={() => {
          window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: service.slug } }));
        }}
        className="p-3.5 sm:p-6 lg:p-7 flex flex-col justify-between h-full w-full"
        aria-label={`Explore ${service.title}`}
      >
        <div>
          {/* Header row: Icon & Number */}
          <div className="flex items-center justify-between gap-1.5 mb-3.5 sm:mb-5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#071A3D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0B2450] transition-colors shadow-sm">
              <Icon size={18} className="text-[#C49A6C] sm:w-5 sm:h-5" strokeWidth={2} />
            </div>
            <span className="text-[10px] sm:text-xs font-black tracking-wider sm:tracking-widest text-[#C49A6C] uppercase text-right">
              Service {service.number}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-sm sm:text-lg font-bold text-[#071A3D] leading-snug mb-2 sm:mb-3 group-hover:text-[#1676C5] transition-colors">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-[11.5px] sm:text-[13.5px] text-slate-600 leading-relaxed mb-4 sm:mb-6">
            {service.shortDesc}
          </p>
        </div>

        {/* Footer link */}
        <div className="pt-3 sm:pt-4 border-t border-slate-100 flex items-center justify-between text-[10.5px] sm:text-xs font-bold text-[#071A3D] group-hover:text-[#C49A6C] transition-colors uppercase tracking-wider">
          <span>Explore Service</span>
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1 flex-shrink-0" />
        </div>
      </Link>
    </motion.div>
  );
}
