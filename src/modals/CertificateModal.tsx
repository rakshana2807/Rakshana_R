import React, { useEffect } from 'react';
import { Certification } from '../data/portfolioData';
import { soundEffects } from '../ui/SoundEffects';
import { X, CheckCircle2, ShieldCheck, ExternalLink, Award, Sparkles } from 'lucide-react';

interface CertificateModalProps {
  cert: Certification | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ cert, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (cert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#100B1B]/95 border border-[#BF5AFF]/40 shadow-[0_0_60px_rgba(191,90,255,0.3)] p-6 sm:p-8 text-left backdrop-blur-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            soundEffects.playSelect();
            onClose();
          }}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-[#BF5AFF]/20 text-[#B8AEC7] hover:text-white flex items-center justify-center transition-colors border border-purple-900/30"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="font-mono text-xs text-[#BF5AFF] uppercase tracking-wider">
            Verified Credential &bull; {cert.number}
          </span>
          {cert.isLatestFeatured && (
            <span className="text-[10px] font-mono text-[#D8B4FE] bg-[#BF5AFF]/20 px-2 py-0.5 rounded-full border border-[#BF5AFF]/40 shadow-[0_0_10px_rgba(191,90,255,0.4)] flex items-center gap-1">
              <Sparkles size={11} className="text-[#BF5AFF]" />
              Latest Featured Certification
            </span>
          )}
          {cert.status && (
            <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30">
              {cert.status}
            </span>
          )}
          {cert.badge && (
            <span className="text-[10px] font-mono text-[#FFFFFF] bg-purple-900/40 px-2 py-0.5 rounded-full border border-purple-500/30">
              {cert.badge}
            </span>
          )}
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] mb-1 leading-snug">
          {cert.title}
        </h3>
        <p className="text-sm text-[#B8AEC7] font-light">
          {cert.issuer}
        </p>

        {cert.description && (
          <p className="text-xs sm:text-sm text-[#E0DEEC]/90 font-light leading-relaxed mt-3">
            {cert.description}
          </p>
        )}

        {(cert.dateOrDuration || cert.professor || cert.rollNo) && (
          <div className="text-xs font-mono text-[#8B9CFF] mt-2 space-y-1">
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {cert.dateOrDuration && <span>{cert.dateOrDuration}</span>}
              {cert.rollNo && <span className="text-[#B8AEC7]">&bull; Roll No: <strong className="text-white">{cert.rollNo}</strong></span>}
            </div>
            {cert.professor && (
              <div className="text-[#B8AEC7]/80 text-[11px]">
                Coordinators: {cert.professor}
              </div>
            )}
          </div>
        )}

        {/* Certificate Image Preview if available */}
        {cert.certificateImage && (
          <div className="my-5 rounded-2xl overflow-hidden border border-[#BF5AFF]/35 shadow-[0_0_30px_rgba(191,90,255,0.25)] relative group bg-black/40">
            <img
              src={cert.certificateImage}
              alt={`${cert.title} Certificate`}
              className="w-full h-auto object-cover max-h-[420px] rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
              <span className="text-xs font-mono text-white flex items-center gap-1.5">
                <Award size={14} className="text-[#BF5AFF]" />
                Official Credential Proof
              </span>
              <div className="flex items-center gap-2">
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors border border-white/20"
                  >
                    <span>Verify Link</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                <a
                  href={cert.certificateImage}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#BF5AFF] hover:bg-[#A855F7] text-white flex items-center gap-1.5 shadow-[0_0_15px_rgba(191,90,255,0.5)] transition-colors"
                >
                  <span>Open Full Size</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Achievement Quote Text */}
        {cert.achievementText && (
          <div className="my-4 p-4 rounded-xl bg-purple-950/30 border border-[#BF5AFF]/30 text-xs sm:text-sm text-[#D8B4FE] italic leading-relaxed flex items-start gap-2.5">
            <Sparkles size={16} className="text-[#BF5AFF] shrink-0 mt-0.5" />
            <span>&ldquo;{cert.achievementText}&rdquo;</span>
          </div>
        )}

        {/* Detailed Points */}
        {cert.achievements && (
          <div className="my-5 space-y-2">
            {cert.simulationType && (
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#B8AEC7] block mb-1">
                Tasks Completed
              </span>
            )}
            {cert.achievements.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white/[0.02] border border-purple-900/20 flex items-center gap-2.5 text-xs text-[#E0DEEC]"
              >
                <CheckCircle2 size={14} className="text-[#BF5AFF] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}

        {/* Skills if available */}
        {cert.skills && cert.skills.length > 0 && (
          <div className="mb-5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#B8AEC7] block mb-2">
              Skills Applied
            </span>
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#BF5AFF]/15 border border-[#BF5AFF]/30 text-[#D8B4FE]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Scores if available with Neon Purple Highlight */}
        {(cert.score || cert.assignmentScore || cert.proctoredExamScore || cert.totalCandidates) && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4 border-t border-purple-900/20 mb-5">
            {cert.score && (
              <div className="p-3 rounded-xl bg-[#BF5AFF]/10 border border-[#BF5AFF]/30 shadow-[0_0_15px_rgba(191,90,255,0.15)] col-span-2 sm:col-span-1">
                <span className="text-[10px] font-mono text-[#D8B4FE] uppercase block tracking-wider">Overall Score</span>
                <span className="text-sm font-bold text-white drop-shadow-[0_0_10px_rgba(191,90,255,0.6)]">
                  {cert.score}
                </span>
              </div>
            )}
            {cert.assignmentScore && (
              <div className="p-3 rounded-xl bg-white/[0.02] border border-purple-900/20">
                <span className="text-[10px] font-mono text-[#B8AEC7] uppercase block tracking-wider">Assignments</span>
                <span className="text-xs font-semibold text-[#FFFFFF]">{cert.assignmentScore}</span>
              </div>
            )}
            {cert.proctoredExamScore && (
              <div className="p-3 rounded-xl bg-white/[0.02] border border-purple-900/20">
                <span className="text-[10px] font-mono text-[#B8AEC7] uppercase block tracking-wider">Proctored Exam</span>
                <span className="text-xs font-semibold text-[#FFFFFF]">{cert.proctoredExamScore}</span>
              </div>
            )}
            {cert.totalCandidates && (
              <div className="p-3 rounded-xl bg-white/[0.02] border border-purple-900/20 col-span-2 sm:col-span-3">
                <span className="text-[10px] font-mono text-[#B8AEC7] uppercase block tracking-wider">Cohort Size</span>
                <span className="text-xs font-semibold text-[#8B9CFF]">{cert.totalCandidates}</span>
              </div>
            )}
          </div>
        )}

        <div className="pt-4 border-t border-purple-900/20 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
            <ShieldCheck size={14} />
            <span>
              {cert.issuer.includes('NPTEL')
                ? 'Authenticated Credential • Ministry of Education'
                : cert.simulationType
                  ? `Verified ${cert.simulationType}`
                  : 'Authenticated Credential'}
            </span>
          </div>

          <button
            onClick={() => {
              soundEffects.playSelect();
              onClose();
            }}
            className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#B8AEC7] hover:text-white transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
