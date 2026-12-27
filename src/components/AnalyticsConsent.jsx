import React, { useEffect, useState } from 'react';
import { getConsent, setConsent, startAnalytics } from '../lib/analytics';
import { useLang } from '../i18n';

const TXT = {
  text: {
    tr: 'Sitede nelerin ilgi gördüğünü anlamak için Google Analytics çerezleri kullanmak istiyorum.',
    en: 'I’d like to use Google Analytics cookies to see what people find interesting here.',
  },
  accept: { tr: 'Kabul et', en: 'Accept' },
  reject: { tr: 'Reddet', en: 'Decline' },
};

const BUTTON =
  'h-11 flex-1 cursor-pointer rounded-full border border-line-strong px-5 text-sm text-paper transition-colors hover:border-paper/60 sm:flex-none';

export default function AnalyticsConsent() {
  const { t } = useLang();
  const [consent, setState] = useState(getConsent);

  useEffect(() => (consent === 'yes' ? startAnalytics() : undefined), [consent]);

  if (consent) return null;

  const choose = (value) => {
    setConsent(value);
    setState(value);
  };

  return (
    <div
      role="region"
      aria-label="Google Analytics"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-2xl flex-col gap-4 rounded-2xl border border-line-strong bg-ink-raised p-4 sm:flex-row sm:items-center"
    >
      <p className="flex-1 text-sm leading-relaxed text-paper-dim">{t(TXT.text)}</p>
      <div className="flex gap-2">
        <button type="button" className={BUTTON} onClick={() => choose('no')}>
          {t(TXT.reject)}
        </button>
        <button type="button" className={BUTTON} onClick={() => choose('yes')}>
          {t(TXT.accept)}
        </button>
      </div>
    </div>
  );
}
