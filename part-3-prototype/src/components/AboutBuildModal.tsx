import React, { useEffect } from 'react';
import { X, Cpu, Clock, Layers } from 'lucide-react';

interface AboutBuildModalProps {
  open: boolean;
  onClose: () => void;
}

export const AboutBuildModal: React.FC<AboutBuildModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-build-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#11141f] border border-slate-700/80 p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#29c5e6]">
              Part 3 Submission Notes
            </div>
            <h2 id="about-build-title" className="text-lg font-bold text-white mt-0.5">
              Offline Delivery &amp; Honest Sync Prototype
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
          <div className="rounded-xl bg-[#171922] border border-slate-800 p-3 flex items-start gap-2.5">
            <Cpu className="w-4 h-4 text-[#29c5e6] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">AI &amp; Build Stack Used</div>
              <p className="text-slate-400 mt-0.5">
                Designed and built using <strong>Google Antigravity</strong> (with Gemini) on React 19, Vite, TypeScript, and Tailwind CSS — grounded in live UX observation of <strong>Keet v4.27.2</strong> (Android) and <code>docs.pears.com</code>.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#171922] border border-slate-800 p-3 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">Elapsed Build Time</div>
              <p className="text-slate-400 mt-0.5">
                ~50 minutes from spec to clickable deployment (including PM spec alignment, visual fidelity to Keet v4.27.2 Android, and multi-pass state-machine verification).
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#171922] border border-slate-800 p-3 flex items-start gap-2.5">
            <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">Connection to Parts 1 &amp; 2</div>
              <p className="text-slate-400 mt-0.5">
                Demonstrates Rule #1 from Part 1 and Problem 1 from Part 2: inline <code>&lt;4 KB</code> local notification decryption, text-first relay sync, two-tier helper expiry + honest states, and battery-safe contextual background prompts.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#29c5e6] text-[#071019] text-xs font-bold hover:brightness-110 cursor-pointer"
          >
            Back to Prototype
          </button>
        </div>
      </div>
    </div>
  );
};
