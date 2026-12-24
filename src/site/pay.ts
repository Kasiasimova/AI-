import { payment, whatsappWith } from '../content.ts';
import { texts } from '../i18n.ts';
import { h, outLink } from './dom.ts';
import { currentLang } from './lang.ts';

/** Окно с QR Finik: показывается, если автоматическая оплата недоступна */
function showQr(title: string, price: string) {
  const ui = texts[currentLang()].ui;
  const x = h('button', { type: 'button', class: 'x', 'aria-label': ui.close }, '×');
  const box = h('dialog', { class: 'qr', 'aria-label': ui.qrTitle },
    x, h('h3', {}, title), h('p', { class: 'sumline' }, `${ui.qrAmount}: `, h('b', {}, price)),
    h('img', { src: payment.finikQrImage, alt: 'QR Finik', width: '224', height: '224' }),
    outLink('btn', payment.finikQrUrl, ui.qrOpenBank),
    h('ol', {}, ...ui.qrSteps.map((s) => h('li', {}, s))),
    outLink('ghost', whatsappWith(ui.qrPaidMsg(title, price)), ui.qrSendReceipt));
  x.onclick = () => box.close();
  box.onclick = (e) => e.target === box && box.close();
  box.onclose = () => box.remove();
  document.body.append(box);
  box.showModal();
}

// Сначала пробуем автоматическую оплату Finik: сумма подставляется сама. Если она не ответила, показываем QR
document.addEventListener('click', async (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('button[data-pay]');
  if (!b) return;
  const { pay, title = '', price = '' } = b.dataset, label = b.textContent, lang = currentLang();
  if (payment.finikApi) {
    b.disabled = true;
    b.textContent = texts[lang].ui.opening;
    try {
      const r = await fetch('/api/finik-pay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service: pay, lang }) });
      const data = (await r.json().catch(() => ({}))) as { url?: string };
      if (r.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      console.warn('Finik: автоматическая оплата недоступна, показываю QR', r.status, data);
    } catch {
      /* показываем QR */
    } finally {
      b.disabled = false;
      b.textContent = label;
    }
  }
  showQr(title, price);
});

/** Сообщение после возврата со страницы оплаты */
const params = new URLSearchParams(window.location.search);
const status = params.get('payment');
if (status === 'finik' || status === 'success' || status === 'cancel') {
  const t = texts[currentLang()], ui = t.ui, ok = status !== 'cancel', session = params.get('session_id');
  const link = outLink('btn', whatsappWith(ok ? ui.paidMsgGeneric : t.whatsappMessage), ok ? ui.reportPaid : ui.writeWhatsapp);
  const x = h('button', { type: 'button', class: 'x', 'aria-label': ui.close }, '×');
  const box = h('div', { class: 'paid', role: 'status' }, h('div', {}, h('p', {}, status === 'finik' ? ui.finikReturn : ok ? ui.paidOk : ui.paidCancel), link), x);
  x.onclick = () => box.remove();
  document.body.append(box);
  if (ok && session)
    fetch('/api/notify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id: session }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.ok && (link.href = whatsappWith(ui.paidMsg(d.service, d.amount, d.shortId))))
      .catch(() => {});
}
