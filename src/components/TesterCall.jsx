import React, { useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLang } from '../i18n';

const TXT = {
  button: { tr: 'Test oyuncusu ol', en: 'Become a tester' },
  close: { tr: 'Kapat', en: 'Close' },
  lead: {
    tr: 'Android telefonun varsa oyunu herkesten önce dene.',
    en: 'Got an Android phone? Play it before everyone else.',
  },
  join: { tr: 'Google grubuna katıl', en: 'Join the Google group' },
  joinHint: { tr: 'Play Store’da kullandığın hesapla.', en: 'Use the same account as your Play Store.' },
  optIn: { tr: 'Test kullanıcısı ol', en: 'Become a tester' },
  optInHint: { tr: 'Gruba katılmadan bu sayfa açılmaz.', en: 'This page only works after you join the group.' },
  install: { tr: 'Google Play’den yükle', en: 'Install from Google Play' },
  installHint: { tr: 'Mümkünse 14 gün silme.', en: 'Please keep it for at least 14 days.' },
};

function Step({ number, track, href, label, hint }) {
  return (
    <li>
      <a
        href={href}
        data-track={track}
        target="_blank"
        rel="noopener noreferrer"
        className="group/step flex items-center gap-4 border-t border-line py-4 transition-colors hover:border-line-strong"
      >
        <span className="font-display text-2xl leading-none text-mute">{number}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] text-paper">{label}</span>
          <span className="mt-0.5 block text-[13px] text-mute">{hint}</span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-mute transition-colors group-hover/step:text-paper"
          strokeWidth={1.5}
        />
      </a>
    </li>
  );
}

/** tester = { groupUrl, optInUrl, storeUrl }. Testers must join the group before the opt-in page works. */
export default function TesterCall({ title, tester }) {
  const { t } = useLang();
  const dialogRef = useRef(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        data-track="test_oyuncusu_ol"
        onClick={() => dialogRef.current?.showModal()}
        className="relative z-10 mt-3 inline-flex min-h-11 cursor-pointer items-center rounded-full bg-paper px-4 text-[13px] font-medium text-ink transition-colors hover:bg-white sm:text-sm"
      >
        {t(TXT.button)}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`${title}: ${t(TXT.button)}`}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl border border-line-strong bg-ink-raised p-0 text-paper backdrop:bg-ink/80"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h4 className="font-display text-3xl leading-none">{title}</h4>
            <button
              type="button"
              onClick={close}
              data-track="test_kapat"
              aria-label={t(TXT.close)}
              className="-mr-3 -mt-3 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-paper-dim transition-colors hover:text-paper"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-paper-dim">{t(TXT.lead)}</p>
          <ol className="mt-5">
            <Step number="1" track="test_1_grup" href={tester.groupUrl} label={t(TXT.join)} hint={t(TXT.joinHint)} />
            <Step number="2" track="test_2_katil" href={tester.optInUrl} label={t(TXT.optIn)} hint={t(TXT.optInHint)} />
            <Step number="3" track="test_3_yukle" href={tester.storeUrl} label={t(TXT.install)} hint={t(TXT.installHint)} />
          </ol>
        </div>
      </dialog>
    </>
  );
}
