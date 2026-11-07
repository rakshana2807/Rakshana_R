import React, { useState, useRef } from 'react';
import { PORTFOLIO_DATA, Certification } from '../data/portfolioData';
import { CertificateModal } from '../modals/CertificateModal';
import { soundEffects } from '../ui/SoundEffects';
import {
  ArrowUpRight,
  Award,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Eye,
  Trophy
} from 'lucide-react';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const certs = PORTFOLIO_DATA.certifications;
  const featuredCert = certs.find((c) => c.isLatestFeatured) || certs[0];
  const otherCerts = certs.filter((c) => c.id !== featuredCert.id);

  // 3D Tilt calculation state for featured card
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const featuredCardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!featuredCardRef.current) return;
    const rect = featuredCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Subtle, elegant tilt: max ±5 degrees
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    soundEffects.playHover();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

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
            FEATURED & LATEST CERTIFICATION SPOTLIGHT (3D Tilt & Violet Neon Glow)
            ========================================================================= */}
        {featuredCert && (
          <div className="mb-16">
            <div
              ref={featuredCardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative rounded-3xl p-6 sm:p-9 lg:p-10 bg-gradient-to-br from-[#120B20]/95 via-[#100B1B]/95 to-[#160D27]/95 border border-[#BF5AFF]/50 shadow-[0_0_40px_rgba(191,90,255,0.25)] hover:shadow-[0_0_60px_rgba(191,90,255,0.45)] backdrop-blur-2xl transition-shadow group"
            >
              {/* Animated subtle neon flow border aura */}
              <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-[#BF5AFF]/40 via-[#8B9CFF]/20 to-[#BF5AFF]/40 -z-10 blur-[1px] opacity-75 group-hover:opacity-100 transition-opacity" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Column: Details & Glowing Metrics */}
                <div className="lg:col-span-7 space-y-5">
                  
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D8B4FE] bg-[#BF5AFF]/20 px-3 py-1 rounded-full border border-[#BF5AFF]/40 shadow-[0_0_12px_rgba(191,90,255,0.35)] flex items-center gap-1.5">
                      <Sparkles size={12} className="text-[#BF5AFF]" />
                      Latest &amp; Featured Certification
                    </span>
                    <span className="font-mono text-xs font-medium text-amber-300 bg-amber-500/15 px-3 py-1 rounded-full border border-amber-400/30 flex items-center gap-1.5 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                      <Award size={13} className="text-amber-400" />
                      ELITE Certification
                    </span>
                  </div>

                  {/* Course Title */}
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#FFFFFF] tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-[#D8B4FE] group-hover:to-[#BF5AFF] transition-all">
                      {featuredCert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B8AEC7] mt-1.5 font-light">
                      {featuredCert.issuer}
                    </p>
                    <div className="text-xs font-mono text-[#8B9CFF] mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                      {featuredCert.dateOrDuration && <span>{featuredCert.dateOrDuration}</span>}
                      {featuredCert.rollNo && (
                        <span>&bull; Roll No: <strong className="text-white font-mono">{featuredCert.rollNo}</strong></span>
                      )}
                    </div>
                  </div>

                  {/* 96% Score Highlight with Purple Neon Glow */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-[#BF5AFF]/30 shadow-[inset_0_0_20px_rgba(191,90,255,0.12)]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-purple-900/30">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#B8AEC7] block">
                          Consolidated Score
                        </span>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="font-display text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#D8B4FE] to-[#BF5AFF] drop-shadow-[0_0_22px_rgba(191,90,255,0.85)]">
                            96%
                          </span>
                          <span className="text-xs font-mono text-[#D8B4FE] bg-[#BF5AFF]/20 px-2.5 py-0.5 rounded-full border border-[#BF5AFF]/40 flex items-center gap-1 shadow-[0_0_10px_rgba(191,90,255,0.4)]">
                            <Trophy size={11} className="text-amber-300" />
                            {featuredCert.badge}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs sm:text-right">
                        <div className="p-2 rounded-xl bg-purple-950/40 border border-purple-800/30">
                          <span className="text-[10px] font-mono text-[#B8AEC7] block">Online Assignments</span>
                          <strong className="text-white font-mono text-xs sm:text-sm">
                            {featuredCert.assignmentScore}
                          </strong>
                        </div>
                        <div className="p-2 rounded-xl bg-purple-950/40 border border-purple-800/30">
                          <span className="text-[10px] font-mono text-[#B8AEC7] block">Proctored Exam</span>
                          <strong className="text-white font-mono text-xs sm:text-sm">
                            {featuredCert.proctoredExamScore}
                          </strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2.5 flex items-center justify-between text-xs font-mono text-[#8B9CFF]">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck size={13} className="text-emerald-400" />
                        <span>Funded by MoE, Govt. of India</span>
                      </span>
                      <span className="text-[#B8AEC7] text-[11px]">
                        {featuredCert.totalCandidates}
                      </span>
                    </div>
                  </div>

                  {/* Achievement Text Quote */}
                  {featuredCert.achievementText && (
                    <div className="p-4 rounded-xl bg-purple-950/25 border border-[#BF5AFF]/25 text-xs sm:text-sm text-[#D8B4FE] leading-relaxed italic flex items-start gap-2.5 shadow-[0_0_15px_rgba(191,90,255,0.08)]">
                      <Sparkles size={16} className="text-[#BF5AFF] shrink-0 mt-0.5" />
                      <span>&ldquo;{featuredCert.achievementText}&rdquo;</span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        soundEffects.playSelect();
                        setSelectedCert(featuredCert);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#BF5AFF] to-[#A855F7] hover:from-[#A855F7] hover:to-[#BF5AFF] text-white text-xs sm:text-sm font-medium flex items-center gap-2 shadow-[0_0_25px_rgba(191,90,255,0.5)] hover:shadow-[0_0_35px_rgba(191,90,255,0.7)] transition-all cursor-pointer"
                    >
                      <Eye size={15} />
                      <span>View Full Certificate</span>
                      <ArrowUpRight size={14} />
                    </button>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <ShieldCheck size={14} />
                      <span>Authenticated &bull; IIT Madras</span>
                    </div>
                  </div>

                </div>

                {/* Right Column: Interactive Certificate Preview */}
                <div className="lg:col-span-5">
                  <div
                    onClick={() => {
                      soundEffects.playSelect();
                      setSelectedCert(featuredCert);
                    }}
                    className="relative rounded-2xl overflow-hidden border border-[#BF5AFF]/40 bg-black/60 shadow-[0_0_30px_rgba(191,90,255,0.3)] hover:shadow-[0_0_45px_rgba(191,90,255,0.55)] cursor-pointer group/thumb transition-all"
                  >
                    {/* Certificate Image Thumbnail */}
                    {featuredCert.certificateImage ? (
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={featuredCert.certificateImage}
                          alt={featuredCert.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent group-hover/thumb:via-black/10 transition-colors" />

                        {/* Hover Overlay with View Action */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                          <span className="px-4 py-2 rounded-xl bg-[#BF5AFF] text-white text-xs font-mono font-medium flex items-center gap-1.5 shadow-[0_0_20px_rgba(191,90,255,0.8)]">
                            <Eye size={14} />
                            <span>Click to Expand</span>
                          </span>
                        </div>

                        {/* Bottom Info Bar inside image */}
                        <div className="absolute bottom-0 inset-x-0 p-3.5 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-white flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                            <Award size={12} className="text-[#BF5AFF]" />
                            Official NPTEL Proof
                          </span>
                          <span className="text-[11px] font-mono text-[#D8B4FE] bg-[#BF5AFF]/30 px-2 py-0.5 rounded border border-[#BF5AFF]/40">
                            Elite 96%
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[4/3] flex items-center justify-center text-xs font-mono text-[#B8AEC7]">
                        Preview Available in Modal
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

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
              const isFeatured = cert.id === featuredCert?.id;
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
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] text-[#D8B4FE]/70 uppercase tracking-widest">
                        0{cert.number} &bull; {cert.category}
                      </span>
                      {isFeatured ? (
                        <span className="text-[10px] font-mono text-[#D8B4FE] bg-[#BF5AFF]/25 px-2 py-0.5 rounded border border-[#BF5AFF]/40 shadow-[0_0_8px_rgba(191,90,255,0.3)]">
                          Featured &bull; 96%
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
                          Verified Certificate
                        </span>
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
