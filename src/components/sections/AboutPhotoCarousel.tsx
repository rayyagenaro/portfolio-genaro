'use client';

/* oxlint-disable next/no-img-element -- The photos are existing WebP files. */
/* oxlint-disable jsx-a11y/no-noninteractive-tabindex, jsx-a11y/no-static-element-interactions -- The scroll viewport needs focus so arrow keys can advance a full slide. */
import { useRef, useState } from 'react';

const photos = [
  { src: '/photos/profile1.webp', alt: 'Genaro after his undergraduate thesis defense at ITS', caption: 'After my thesis defense at ITS.' },
  { src: '/photos/profile3.webp', alt: 'Genaro smiling at a café in a burgundy jacket', caption: 'A candid portrait at a café.' },
  { src: '/photos/profile2.webp', alt: 'Genaro at the beach at sunset', caption: 'Sunset at the beach.' },
];

export function AboutPhotoCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function step(direction: number) {
    const viewport = track.current;
    if (!viewport?.clientWidth) return;
    const current = Math.round(viewport.scrollLeft / viewport.clientWidth);
    const next = (current + direction + photos.length) % photos.length;
    viewport.scrollTo({ left: next * viewport.clientWidth });
  }

  return (
    <section className="about-carousel" aria-roledescription="carousel" aria-label="Personal photos">
      <div className="photo-frame">
        <div
          id="about-photo-track"
          className="about-carousel-track"
          ref={track}
          tabIndex={0}
          aria-label="Photos. Use the left and right arrow keys to browse."
          onScroll={(event) => {
            const viewport = event.currentTarget;
            const nearest = Math.round(viewport.scrollLeft / viewport.clientWidth);
            setActive(Math.max(0, Math.min(nearest, photos.length - 1)));
          }}
          onKeyDown={(event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
          }}
        >
          {photos.map((photo, index) => (
            <figure key={photo.src} className="about-carousel-slide" aria-roledescription="slide" aria-label={`${index + 1} of ${photos.length}`} aria-hidden={index !== active}>
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" draggable={false} />
            </figure>
          ))}
        </div>
      </div>
      <div className="about-carousel-footer">
        <p aria-live="polite"><span>{active + 1} / {photos.length}</span> {photos[active].caption}</p>
        <div className="about-carousel-buttons">
          <button type="button" aria-controls="about-photo-track" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
          <button type="button" aria-controls="about-photo-track" aria-label="Next photo" onClick={() => step(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
