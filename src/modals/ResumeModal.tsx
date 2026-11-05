import React, { useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../ui/SoundEffects';
import {
  X,
  Download,
  Printer,
  FileText,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    soundEffects.playSelect();
    window.print();
  };

  const handleDownload = () => {
    soundEffects.playSelect();
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.personal.resumeUrl;
    link.download = 'Rakshana_R_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0E15] border border-white/10 shadow-2xl p-6 sm:p-8 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Controls */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-[#9B6DFF]" />
            <span className="font-display font-semibold text-sm text-[#F5F5F7]">
              Curriculum Vitae Preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#A4A4B0] hover:text-white transition-colors"
              title="Print"
            >
              <Printer size={15} />
            </button>
            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-lg bg-[#9B6DFF] hover:bg-[#8A58F5] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </button>
            <button
              onClick={() => {
                soundEffects.playSelect();
                onClose();
              }}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#A4A4B0] hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Minimal Document Sheet */}
        <div className="space-y-6 text-[#B8AEC7] text-xs sm:text-sm font-light">
          
          {/* Identity with Photo */}
          <div className="pb-5 border-b border-purple-900/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl overflow-hidden p-[2px] bg-gradient-to-tr from-[#BF5AFF] via-[#A855F7] to-[#8B9CFF] shadow-[0_0_20px_rgba(191,90,255,0.4)]">
                <img
                  src={PORTFOLIO_DATA.personal.avatarUrl}
                  alt={PORTFOLIO_DATA.personal.name}
                  className="w-full h-full object-cover rounded-[14px]"
                />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  {PORTFOLIO_DATA.personal.name}
                </h1>
                <p className="font-mono text-xs text-[#BF5AFF] mt-0.5">
                  IT - Student &bull; UI/UX Designer &bull; Frontend Developer
                </p>
                <p className="text-xs text-[#B8AEC7] mt-0.5">
                  DOB: {PORTFOLIO_DATA.personal.dob} &bull; {PORTFOLIO_DATA.personal.gender}
                </p>
              </div>
            </div>

            <div className="space-y-1 text-xs font-mono text-[#B8AEC7] sm:text-right">
              <div className="flex items-center sm:justify-end gap-1.5">
                <Mail size={12} className="text-[#BF5AFF]" />
                <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="hover:text-white transition-colors">
                  {PORTFOLIO_DATA.personal.email}
                </a>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Phone size={12} className="text-[#BF5AFF]" />
                <a href={`tel:${PORTFOLIO_DATA.personal.phone}`} className="hover:text-white transition-colors">
                  {PORTFOLIO_DATA.personal.phone}
                </a>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <MapPin size={12} className="text-[#BF5AFF]" />
                <span>{PORTFOLIO_DATA.personal.location}</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF] font-semibold mb-2">
              Education
            </h2>
            {PORTFOLIO_DATA.education.map((edu, i) => (
              <div key={i} className="mb-2 p-3 rounded-xl bg-white/[0.02] border border-purple-900/20">
                <div className="flex justify-between font-medium text-[#FFFFFF]">
                  <span>{edu.degree}</span>
                  <span className="font-mono text-xs text-[#BF5AFF]">{edu.duration}</span>
                </div>
                <div className="text-xs text-[#D8B4FE] mt-0.5">{edu.institution} &bull; {edu.location}</div>
                <p className="mt-1 leading-relaxed text-[#B8AEC7]">{edu.description}</p>
              </div>
            ))}
          </div>

          {/* Verified Projects from Resume */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF] font-semibold mb-2">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PORTFOLIO_DATA.projects.slice(0, 5).map((proj) => (
                <div key={proj.id} className="p-3 rounded-xl bg-white/[0.02] border border-purple-900/20">
                  <div className="flex justify-between items-start">
                    <span className="font-display font-semibold text-xs text-[#FFFFFF]">
                      {proj.fullTitle || proj.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#BF5AFF] shrink-0 ml-2">
                      {proj.number}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#D8B4FE] mt-0.5">{proj.category}</div>
                  <p className="mt-1 text-[11px] text-[#B8AEC7] line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Courses from Resume */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF] font-semibold mb-2">
              Courses &amp; Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-purple-900/20">
                <span className="font-semibold text-[#FFFFFF] block">NPTEL – UI Design</span>
                <span className="text-[#D8B4FE] text-[11px]">Elite + Silver | 87% Overall | Top 5% Performer</span>
              </div>
              {PORTFOLIO_DATA.personal.courses?.map((course, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/[0.02] border border-purple-900/20">
                  <span className="font-semibold text-[#FFFFFF] block">{course.name}</span>
                  <span className="text-[#D8B4FE] text-[11px]">{course.issuer} &bull; {course.duration}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages & Technical Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-purple-900/20">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF] font-semibold mb-2">
                Languages
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {PORTFOLIO_DATA.personal.languages?.map((lang, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.03] border border-purple-900/30 text-[#FFFFFF]"
                  >
                    <strong>{lang.name}</strong> <span className="text-[#B8AEC7] text-[11px]">({lang.level})</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF] font-semibold mb-2">
                Core Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Python",
                  "C++",
                  "DSA",
                  "UI/UX Design",
                  "Frontend Development",
                  "Backend Development",
                  "Git & GitHub"
                ].map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-0.5 rounded-lg bg-[#BF5AFF]/15 border border-[#BF5AFF]/30 text-[#D8B4FE]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
