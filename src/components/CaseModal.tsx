import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { CaseStudy, SitePackageId } from '../data/studio';
import type { LocalizedContent } from '../data/i18n';
import { EditorialImage } from './EditorialImage';

interface CaseModalProps {
  caseStudy: CaseStudy | null;
  labels: LocalizedContent['casesSection'];
  onClose: () => void;
  onOrderSimilar: (packageId: SitePackageId, note: string) => void;
}

export function CaseModal({
  caseStudy,
  labels,
  onClose,
  onOrderSimilar,
}: CaseModalProps) {
  useEffect(() => {
    if (!caseStudy) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caseStudy.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C10]/80 backdrop-blur-xs p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden max-h-[90vh] flex flex-col border border-[#E4E4E7]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.modalCloseAria}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 text-[#0B0C10] border border-[#E4E4E7] hover:bg-[#0B0C10] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto">
          <div className="aspect-[16/9] max-h-[380px] w-full bg-[#F7F7F9] overflow-hidden">
            <EditorialImage
              src={caseStudy.image}
              alt={caseStudy.title}
              title={caseStudy.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                <span>{caseStudy.clientType}</span>
                <span aria-hidden="true">·</span>
                <span>{caseStudy.timeline}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0C10]">
                {caseStudy.title}
              </h3>
            </div>

            <div className="p-5 rounded-xl bg-[#F7F7F9] border border-[#E4E4E7] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <span className="font-mono text-xl font-medium text-[#1D4ED8] tabular-nums">
                {caseStudy.metric}
              </span>
              <span className="text-xs text-[#52525B]">{caseStudy.metricContext}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#71717A]">
                  {labels.modalChallenge}
                </p>
                <p className="text-sm leading-relaxed text-[#0B0C10]">
                  {caseStudy.challenge}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#71717A]">
                  {labels.modalSolution}
                </p>
                <p className="text-sm leading-relaxed text-[#0B0C10]">
                  {caseStudy.solution}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#52525B]">{caseStudy.deliverables}</p>
              <button
                type="button"
                onClick={() => {
                  onOrderSimilar(
                    caseStudy.recommendedPackage,
                    `${labels.similarNotePrefix} «${caseStudy.title}».`
                  );
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{labels.modalOrderSimilar}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
