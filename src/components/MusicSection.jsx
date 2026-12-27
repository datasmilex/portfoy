import React from 'react';
import Reveal from './Reveal';
import { SPOTIFY_ARTIST_ID } from '../data/portfolio';
import { useLang } from '../i18n';

const TXT = {
  heading: { tr: 'Müzik', en: 'Music' },
  lead: { tr: 'Müzik de yapıyorum.', en: 'I make music too.' },
  body: {
    tr: 'Kendi parçalarım burada. Oyunlarımın müziklerini de burada paylaşacağım.',
    en: 'These are my own tracks. The music from my games will land here too.',
  },
};

// The player reads the artist page, so new releases show up without a code change.
export default function MusicSection() {
  const { t } = useLang();

  return (
    <section id="muzik" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal as="h2" className="mb-8 text-sm text-mute">
        {t(TXT.heading)}
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="font-display text-[1.75rem] leading-[1.15] text-paper sm:text-4xl">{t(TXT.lead)}</p>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-mute sm:text-base">{t(TXT.body)}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <iframe
            title="Spotify: Yunovax"
            src={`https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST_ID}?theme=0`}
            height="352"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block w-full rounded-xl border-0"
          />
        </Reveal>
      </div>
    </section>
  );
}
