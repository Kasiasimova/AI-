import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { ArrowUpRight, RotateCcw, Upload, X } from 'lucide-react';
import {
  INSTAGRAM_URL,
  STUDIO_IMAGES,
  type CaseStudy,
  type CustomPhotosMap,
  type PhotoSlotKey,
} from '../data/studio';
import type { LocalizedContent } from '../data/i18n';
import { EditorialImage } from './EditorialImage';

interface PhotoManagerDrawerProps {
  isOpen: boolean;
  photos: CustomPhotosMap;
  cases: CaseStudy[];
  labels: LocalizedContent['photoDrawer'];
  storageWarning: string | null;
  onClose: () => void;
  onUpdatePhoto: (slot: PhotoSlotKey, dataUrl: string) => void;
  onResetSlot: (slot: PhotoSlotKey) => void;
  onResetAll: () => void;
}

interface PhotoSlotDefinition {
  key: PhotoSlotKey;
  label: string;
  hint: string;
  fallbackUrl: string;
}

function compressImageToDataUrl(file: File, maxDimension = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('File read error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function PhotoManagerDrawer({
  isOpen,
  photos,
  cases,
  labels,
  storageWarning,
  onClose,
  onUpdatePhoto,
  onResetSlot,
  onResetAll,
}: PhotoManagerDrawerProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const slots: PhotoSlotDefinition[] = useMemo(
    () => [
      {
        key: 'hero',
        label: labels.heroSlotLabel,
        hint: labels.heroSlotHint,
        fallbackUrl: STUDIO_IMAGES.hero,
      },
      {
        key: 'case-horeca',
        label: `${labels.caseSlotPrefix} 1 · ${cases[0]?.clientType ?? ''}`,
        hint: cases[0]?.title ?? '',
        fallbackUrl: STUDIO_IMAGES.restaurant,
      },
      {
        key: 'case-furniture',
        label: `${labels.caseSlotPrefix} 2 · ${cases[1]?.clientType ?? ''}`,
        hint: cases[1]?.title ?? '',
        fallbackUrl: STUDIO_IMAGES.ecommerce,
      },
      {
        key: 'case-b2b',
        label: `${labels.caseSlotPrefix} 3 · ${cases[2]?.clientType ?? ''}`,
        hint: cases[2]?.title ?? '',
        fallbackUrl: STUDIO_IMAGES.b2b,
      },
    ],
    [cases, labels]
  );

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = async (
    slot: PhotoSlotKey,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onUpdatePhoto(slot, dataUrl);
      setNotice(labels.updatedNotice);
    } catch {
      setNotice(labels.errorNotice);
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0C10]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full flex flex-col border-l border-[#E4E4E7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-[#E4E4E7]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#0B0C10]">
              {labels.title}
            </h2>
            <p className="text-xs text-[#52525B] mt-1">{labels.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeAria}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E4E7] text-[#0B0C10] hover:bg-[#F7F7F9] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(storageWarning || notice) && (
          <div className="px-6 py-2.5 bg-[#F7F7F9] border-b border-[#E4E4E7] text-xs text-[#0B0C10]">
            {storageWarning || notice}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {slots.map((slot) => {
            const customSrc = photos[slot.key];
            const currentSrc = customSrc || slot.fallbackUrl;

            return (
              <div
                key={slot.key}
                className="rounded-xl border border-[#E4E4E7] p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
              >
                <div className="w-full sm:w-32 aspect-[4/3] rounded-lg overflow-hidden bg-[#F7F7F9] border border-[#E4E4E7] shrink-0">
                  <EditorialImage
                    src={currentSrc}
                    alt={slot.label}
                    title={slot.label}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-3">
                  <div>
                    <p className="text-sm font-bold text-[#0B0C10]">{slot.label}</p>
                    <p className="text-xs text-[#52525B] mt-0.5 leading-relaxed">
                      {slot.hint}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap">
                      <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{labels.uploadBtn}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(slot.key, e)}
                        className="sr-only"
                      />
                    </label>

                    {customSrc && (
                      <button
                        type="button"
                        onClick={() => {
                          onResetSlot(slot.key);
                          setNotice(labels.resetSlotNotice);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E4E4E7] text-xs font-medium text-[#52525B] hover:text-[#0B0C10] hover:bg-[#F7F7F9] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{labels.resetBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#1D4ED8] transition-colors"
            >
              <span>{labels.openInstagram}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {Object.keys(photos).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setNotice(labels.resetAllNotice);
                }}
                className="text-xs font-medium text-[#52525B] hover:text-red-600 transition-colors cursor-pointer"
              >
                {labels.resetAllBtn}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#0B0C10] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            {labels.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
