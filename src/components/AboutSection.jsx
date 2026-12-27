import React from 'react';
import Reveal from './Reveal';
import { CAPABILITIES } from '../data/portfolio';
import { useLang } from '../i18n';

const TXT = {
  heading: { tr: 'Hakkımda', en: 'About' },
  lead: {
    tr: 'Ben Yunus. Bir fikri tasarımından yayına kadar kendim götürüyorum.',
    en: 'I’m Yunus. I take an idea from first design to release myself.',
  },
  body: {
    tr: 'Yunovax adıyla mobil oyunlar, Android uygulamaları ve web ürünleri yapıyorum. Arayüzü de çiziyorum, kodu da yazıyorum; Roblox tarafında ise hikâyesi olan dünyalar kuruyorum.',
    en: 'As Yunovax I make mobile games, Android apps and web products. I draw the interface and write the code, and on Roblox I build worlds with a story behind them.',
  },
};

export default function AboutSection() {
  const { t } = useLang();

  return (
    <section id="hakkimda" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal as="h2" className="mb-8 text-sm text-mute">
        {t(TXT.heading)}
      </Reveal>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="font-display text-[1.75rem] leading-[1.15] text-paper sm:text-4xl">{t(TXT.lead)}</p>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-mute sm:text-base">{t(TXT.body)}</p>
        </Reveal>

        <Reveal as="dl" delay={0.1}>
          {CAPABILITIES.map(({ label, items }) => (
            <div key={label.en} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-3.5 text-[15px]">
              <dt className="text-mute">{t(label)}</dt>
              <dd className="text-paper-dim">{t(items)}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
