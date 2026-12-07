import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Trash2, X } from 'lucide-react';
import {
  buildOrderSummaryText,
  buildWhatsAppUrl,
  formatUsd,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  type ClientOrder,
} from '../data/studio';
import type { LocalizedContent } from '../data/i18n';

interface OrdersDrawerProps {
  isOpen: boolean;
  orders: ClientOrder[];
  labels: LocalizedContent['ordersDrawer'];
  summaryLabels: LocalizedContent['orderSection'];
  onClose: () => void;
  onUpdateStatus: (id: string, status: ClientOrder['status']) => void;
  onDeleteOrder: (id: string) => void;
}

const STATUSES: ClientOrder['status'][] = ['Новая', 'В работе', 'Завершена'];

export function OrdersDrawer({
  isOpen,
  orders,
  labels,
  summaryLabels,
  onClose,
  onUpdateStatus,
  onDeleteOrder,
}: OrdersDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  const handleCopy = async (order: ClientOrder) => {
    try {
      await navigator.clipboard.writeText(
        buildOrderSummaryText(order, summaryLabels)
      );
      setCopiedId(order.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0C10]/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full flex flex-col border-l border-[#E4E4E7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-[#E4E4E7]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#0B0C10]">
              {labels.title} ({orders.length})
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

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-[#E4E4E7] p-8 text-center space-y-2">
              <p className="text-base font-semibold text-[#0B0C10]">
                {labels.emptyTitle}
              </p>
              <p className="text-sm text-[#52525B]">{labels.emptyDesc}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-xl border border-[#E4E4E7] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#52525B] font-mono tabular-nums">
                        <span>{order.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{order.createdAt}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#0B0C10] mt-1">
                        {order.clientName} — {order.businessNiche}
                      </h3>
                      <p className="text-xs text-[#52525B] mt-0.5">{order.contact}</p>
                    </div>

                    <div className="text-right">
                      <p className="font-mono text-base font-medium text-[#1D4ED8] tabular-nums">
                        {formatUsd(order.estimatedPriceUsd)}
                      </p>
                      <p className="text-xs text-[#52525B] tabular-nums">
                        {order.estimatedDaysLabel}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-[#52525B] space-y-1 pt-3 border-t border-[#E4E4E7]">
                    <p>
                      <span className="font-semibold text-[#0B0C10]">
                        {labels.formatLabel}
                      </span>{' '}
                      {order.packageTitle}
                    </p>
                    {order.addonTitles.length > 0 && (
                      <p>
                        <span className="font-semibold text-[#0B0C10]">
                          {labels.addonsLabel}
                        </span>{' '}
                        {order.addonTitles.join(', ')}
                      </p>
                    )}
                    {order.currentLink && (
                      <p>
                        <span className="font-semibold text-[#0B0C10]">
                          {labels.linkLabel}
                        </span>{' '}
                        {order.currentLink}
                      </p>
                    )}
                    {order.notes && (
                      <p className="pt-1 text-[#0B0C10] leading-relaxed">{order.notes}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4E4E7]">
                    <select
                      aria-label={`${labels.statusPrefix} ${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        onUpdateStatus(order.id, e.target.value as ClientOrder['status'])
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#E4E4E7] bg-white text-xs font-medium text-[#0B0C10] focus:outline-none focus:border-[#1D4ED8]"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {labels.statusPrefix} {labels.statusLabels[status]}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(order)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E4E7] text-xs font-medium text-[#0B0C10] hover:bg-[#F7F7F9] transition-colors cursor-pointer"
                      >
                        {copiedId === order.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                            <span>{labels.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{labels.copyBtn}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteOrder(order.id)}
                        aria-label={`${labels.deleteAria} ${order.id}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#71717A] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl(labels.whatsappFooterGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#1D4ED8] transition-colors"
            >
              <span>Instagram {INSTAGRAM_HANDLE}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#0B0C10] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            {labels.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
