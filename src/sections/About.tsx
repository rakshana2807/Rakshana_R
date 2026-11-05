import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../ui/SoundEffects';
import { ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const { heading, paragraphs, metrics } = PORTFOLIO_DATA.about;
  const { location, email } = PORTFOLIO_DATA.personal;

  return (
    <section id="about" className="relative py-32 border-t border-purple-900/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Label */}
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#BF5AFF] block mb-2">
            01 &bull; ABOUT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FFFFFF]">
            {heading}
          </h2>
        </div>

        {/* Editorial Layout: Text & One Subtle Visual Element */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Narrative Content */}
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#B8AEC7] font-light leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={idx === 0 ? "text-base sm:text-lg text-[#FFFFFF] font-normal leading-relaxed" : ""}
              >
                {p}
              </p>
            ))}

            {/* Metrics Row */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-purple-900/20">
              {metrics.map((m, idx) => (
                <div key={idx}>
                  <div className="font-display text-2xl font-bold text-[#FFFFFF]">
                    {m.value}
                  </div>
                  <div className="text-xs text-[#B8AEC7] mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Refined Glassmorphism Profile Card */}
          <div className="lg:col-span-5">
            <div
              onMouseEnter={() => soundEffects.playHover()}
              className="p-7 rounded-2xl neon-animated-card space-y-6"
            >
              <div className="flex items-center justify-between pb-5 border-b border-purple-900/20">
                <span className="font-mono text-xs text-[#B8AEC7] uppercase tracking-wider">
                  Profile Overview
                </span>
                <span className="font-mono text-[11px] text-[#D8B4FE] bg-[#BF5AFF]/15 px-2.5 py-0.5 rounded-full border border-[#BF5AFF]/30">
                  Open for Opportunities
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl overflow-hidden p-[2px] bg-gradient-to-tr from-[#BF5AFF] via-[#A855F7] to-[#8B9CFF] shadow-[0_0_25px_rgba(191,90,255,0.45)]">
                  <img
                    src={PORTFOLIO_DATA.personal.avatarUrl}
                    alt={PORTFOLIO_DATA.personal.name}
                    className="w-full h-full object-cover rounded-[14px]"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
                    {PORTFOLIO_DATA.personal.name}
                  </h3>
                  <p className="text-xs font-mono text-[#BF5AFF] mt-0.5">
                    IT - Student &bull; UI/UX &bull; Frontend
                  </p>
                  <p className="text-xs text-[#B8AEC7] mt-0.5">
                    {location}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#BF5AFF]/15 text-[#D8B4FE] border border-[#BF5AFF]/25">
                      DOB: {PORTFOLIO_DATA.personal.dob}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#B8AEC7] pt-1">
                <div className="flex justify-between py-1.5 border-b border-purple-900/15">
                  <span>Degree</span>
                  <span className="text-[#FFFFFF] font-medium">B.Tech Information Technology</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-purple-900/15">
                  <span>Institution</span>
                  <span className="text-[#FFFFFF] font-medium text-right">Bannari Amman Institute of Tech</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-purple-900/15">
                  <span>Timeline</span>
                  <span className="text-[#FFFFFF] font-medium">08/2025 &ndash; 07/2029</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-purple-900/15">
                  <span>Phone</span>
                  <a
                    href={`tel:${PORTFOLIO_DATA.personal.phone}`}
                    className="text-[#D8B4FE] hover:text-[#BF5AFF] transition-colors"
                  >
                    {PORTFOLIO_DATA.personal.phone}
                  </a>
                </div>
                <div className="flex justify-between py-1.5 border-b border-purple-900/15">
                  <span>Contact</span>
                  <a
                    href={`mailto:${email}`}
                    className="text-[#D8B4FE] hover:text-[#BF5AFF] hover:underline flex items-center gap-1 transition-colors"
                  >
                    <span>{email}</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>

              {/* Languages from Resume */}
              <div className="pt-2 border-t border-purple-900/20">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#B8AEC7] mb-2">
                  Languages
                </div>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.personal.languages?.map((lang, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] border border-purple-900/30 text-[#FFFFFF] flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BF5AFF]" />
                      <strong>{lang.name}</strong>
                      <span className="text-[#B8AEC7] text-[11px]">({lang.level})</span>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
