import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Initial Inquiry',
    description: "We understand the client's strategic objectives, key concerns, and organizational risk parameters.",
  },
  {
    number: '02',
    title: 'Scope Definition',
    description: 'We establish exact research parameters, authorized channels, deliverables, timelines, and terms.',
  },
  {
    number: '03',
    title: 'Authorization & Confidentiality',
    description: 'We formalize permissions, non-disclosure agreements, and strict compliance boundaries.',
  },
  {
    number: '04',
    title: 'Research & Analysis',
    description: 'We conduct multi-source intelligence gathering, verification, and critical synthesis.',
  },
  {
    number: '05',
    title: 'Reporting & Advisory',
    description: 'We deliver defensible executive findings, scenario analyses, and actionable recommendations.',
  },
];

export default function EngagementTimeline() {
  return (
    /* Flex row on desktop — phase cards + arrows between them.
       Falls back to stacked grid on mobile.                     */
    <div className="flex flex-col lg:flex-row items-stretch gap-0">
      {steps.map((step, i) => (
        <Fragment key={step.number}>
          {/* ── Phase card ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            viewport={{ once: true }}
            className="lg:flex-1 min-w-0 bg-white border border-slate-200/90 rounded-xl lg:rounded-2xl p-3.5 sm:p-4 lg:p-6 shadow-xs
                       hover:border-[#C49A6C] hover:shadow-md transition-all duration-200
                       flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2.5 lg:block mb-1.5 lg:mb-0">
                <div className="flex items-center gap-2.5 min-w-0 lg:block">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg lg:rounded-xl bg-[#071A3D] text-[#C49A6C] font-black text-[11px] lg:text-xs
                                  flex items-center justify-center flex-shrink-0 lg:mb-4
                                  group-hover:bg-[#C49A6C] group-hover:text-[#071A3D]
                                  transition-colors shadow-xs">
                    {step.number}
                  </div>

                  <h4 className="text-[13px] sm:text-sm font-bold text-[#071A3D] lg:mb-2 leading-snug group-hover:text-[#1676C5] transition-colors">
                    {step.title}
                  </h4>
                </div>

                <span className="lg:hidden flex-shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#C49A6C] bg-amber-50/90 border border-[#C49A6C]/25 px-2 py-0.5 rounded-full whitespace-nowrap">
                  Phase {step.number}
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pl-[42px] lg:pl-0">
                {step.description}
              </p>
            </div>

            <div className="hidden lg:flex mt-5 pt-3 border-t border-slate-100 items-center justify-between text-[11px] font-bold text-slate-400 group-hover:text-[#071A3D]">
              <span>Phase {step.number}</span>
              <ChevronRight size={13} className="text-[#C49A6C]" />
            </div>
          </motion.div>

          {/* ── Arrow between cards (not after the last one) ── */}
          {i < steps.length - 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.08 + 0.2 }}
              viewport={{ once: true }}
              /* On mobile/tablet: connected downward indicator; on desktop: horizontal arrow */
              className="flex-shrink-0 self-center flex flex-col lg:flex-row items-center justify-center my-0.5 lg:my-0 lg:mx-2"
            >
              <span className="w-[1.5px] h-1.5 bg-[#C49A6C]/50 lg:hidden" />
              <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[#071A3D] flex items-center justify-center shadow-sm rotate-90 lg:rotate-0">
                <ArrowRight size={12} className="text-[#C49A6C] lg:w-[14px] lg:h-[14px]" />
              </div>
              <span className="w-[1.5px] h-1.5 bg-[#C49A6C]/50 lg:hidden" />
            </motion.div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
