import React, { useState } from 'react';
import { PORTFOLIO_DATA, Certification } from '../data/portfolioData';
import { CertificateModal } from '../modals/CertificateModal';
import { soundEffects } from '../ui/SoundEffects';
import {
  ArrowUpRight,
  Award,
  Sparkles
} from 'lucide-react';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const certs = PORTFOLIO_DATA.certifications;

  return (
    <section id="certifications" className="relative py-32 border-t border-purple-900/15 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#BF5AFF]/10 via-[#A855F7]/10 to-transparent blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#BF5AFF] block">
              04 &bull; CERTIFICATIONS &amp; CREDENTIALS
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#D8B4FE] bg-[#BF5AFF]/15 px-2.5 py-0.5 rounded-full border border-[#BF5AFF]/30">
              <Sparkles size={11} className="text-[#BF5AFF]" />
              Newly Updated
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FFFFFF]">
            Verified Credentials &amp; Honours
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B8AEC7] font-light max-w-2xl leading-relaxed">
            Formal achievements validated across algorithmic computing, user experience design, large language models, enterprise data, and competitive problem solving.
          </p>
        </div>

        {/* =========================================================================
            ALL VERIFIED CREDENTIALS GALLERY (Preserves all existing cards)
            ========================================================================= */}
        <div className="pt-4">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-purple-900/20">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8AEC7]">
              All Verified Credentials &amp; Certifications ({certs.length})
            </h3>
            <span className="text-xs font-mono text-[#BF5AFF]">
              Click any card to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certs.map((cert) => {
              const isFeatured = Boolean(cert.isLatestFeatured);
              return (
                <div
                  key={cert.id}
                  onClick={() => {
                    soundEffects.playSelect();
                    setSelectedCert(cert);
                  }}
                  onMouseEnter={() => soundEffects.playHover()}
                  className={`p-6 rounded-2xl neon-animated-card cursor-pointer flex flex-col justify-between group ${
                    isFeatured ? 'border-[#BF5AFF]/50 shadow-[0_0_25px_rgba(191,90,255,0.25)]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="font-mono text-[10px] text-[#D8B4FE]/70 uppercase tracking-widest">
                        {cert.number} &bull; {cert.category}
                      </span>
                      {isFeatured ? (
                        <span className="text-[10px] font-mono text-[#D8B4FE] bg-[#BF5AFF]/25 px-2 py-0.5 rounded border border-[#BF5AFF]/40 shadow-[0_0_8px_rgba(191,90,255,0.3)]">
                          Featured &bull; 96%
                        </span>
                      ) : cert.simulationType ? (
                        <span className="text-[10px] font-mono text-[#D8B4FE] bg-[#BF5AFF]/15 px-2 py-0.5 rounded border border-[#BF5AFF]/30 shadow-[0_0_8px_rgba(191,90,255,0.2)]">
                          {cert.simulationType}
                        </span>
                      ) : cert.isTopAchievement ? (
                        <span className="text-[10px] font-mono text-[#BF5AFF] bg-[#BF5AFF]/15 px-2 py-0.5 rounded border border-[#BF5AFF]/30 shadow-[0_0_8px_rgba(191,90,255,0.2)]">
                          Distinction
                        </span>
                      ) : null}
                    </div>

                    <h4 className="font-display text-base font-semibold text-[#FFFFFF] group-hover:text-[#D8B4FE] transition-colors mb-1">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#B8AEC7] font-light">
                      {cert.issuer}
                      {cert.status ? ` • ${cert.status}` : ''}
                    </p>

                    {cert.dateOrDuration && (
                      <p className="text-[11px] font-mono text-[#B8AEC7]/70 mt-1">
                        {cert.dateOrDuration}
                      </p>
                    )}
                    {cert.professor && (
                      <p className="text-[11px] font-mono text-[#8B9CFF] mt-0.5">
                        {cert.professor}
                      </p>
                    )}

                    {cert.description && (
                      <p className="text-xs text-[#B8AEC7]/90 font-light leading-relaxed mt-2.5 line-clamp-2">
                        {cert.description}
                      </p>
                    )}

                    {/* Certificate Thumbnail Preview if available */}
                    {cert.certificateImage && (
                      <div className="my-3.5 rounded-xl overflow-hidden aspect-[16/10] bg-black/50 border border-[#BF5AFF]/25 relative group-hover:border-[#BF5AFF]/60 transition-all shadow-[0_0_15px_rgba(191,90,255,0.12)]">
                        <img
                          src={cert.certificateImage}
                          alt={cert.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white/95 bg-black/75 px-2 py-0.5 rounded-md backdrop-blur-md border border-white/10 flex items-center gap-1 shadow-sm">
                          <Award size={11} className="text-[#BF5AFF]" />
                          {cert.simulationType ? cert.simulationType : 'Verified Certificate'}
                        </span>
                      </div>
                    )}

                    {/* Skill Tags if available */}
                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#BF5AFF]/10 border border-[#BF5AFF]/25 text-[#D8B4FE]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-5 mt-5 border-t border-purple-900/20 flex items-center justify-between text-xs">
                    {cert.score ? (
                      <span className="font-mono text-[#8B9CFF] font-medium text-[11px]">
                        {cert.score}
                      </span>
                    ) : cert.badge ? (
                      <span className="font-mono text-[#BF5AFF] font-medium text-[11px]">
                        {cert.badge}
                      </span>
                    ) : (
                      <span className="text-[#B8AEC7]/60 font-mono text-[11px]">
                        Certified
                      </span>
                    )}

                    <span className="text-[#B8AEC7] group-hover:text-[#FFFFFF] font-mono text-xs flex items-center gap-1 transition-colors">
                      <span>View</span>
                      <ArrowUpRight size={12} className="text-[#BF5AFF]" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Certificate Modal */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
