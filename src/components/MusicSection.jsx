import React from 'react';
import Reveal from './Reveal';
import { SPOTIFY_ARTIST_ID } from '../data/portfolio';

// The player reads the artist page, so new releases show up without a code change.
export default function MusicSection() {
  return (
    <section id="muzik" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <iframe
          title="Spotify: Yunovax"
          src={`https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST_ID}?theme=0`}
          height="352"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="block w-full rounded-xl border-0"
        />
      </Reveal>
    </section>
  );
}
