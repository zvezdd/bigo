import { useState } from 'react';
import AnimateIn from './AnimateIn';
import HaikuGallery from './HaikuGallery';

export default function Events() {
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <section className="section events" id="events">
      <div className="container">
        <AnimateIn>
          <p className="section-label">Events</p>
          <h2 className="section-title">Our Events</h2>
        </AnimateIn>

        <div className="events__grid">
          <AnimateIn className="event-card" delay={100}>
            <div className="event-card__header">
              <span className="event-card__badge event-card__badge--done">COMPLETED</span>
              <time className="event-card__date" dateTime="2025-12">
                December 2025
              </time>
            </div>
            <h3 className="event-card__title">LeetCode League</h3>
            <p className="event-card__desc">
              Our inaugural sport programming contest. Participants solved algorithmic problems
              head-to-head in a competitive LeetCode format.
            </p>
          </AnimateIn>

          <AnimateIn
            className={`event-card event-card--upcoming${galleryOpen ? ' event-card--expanded' : ''}`}
            delay={200}
          >
            <button
              type="button"
              className="event-card__button"
              onClick={() => setGalleryOpen((v) => !v)}
              aria-expanded={galleryOpen}
              aria-controls="haiku-gallery"
            >
              <div className="event-card__header">
                <span className="event-card__badge event-card__badge--done">COMPLETED</span>
                <time className="event-card__date" dateTime="2026-06">
                  June 11–12, 2026
                </time>
              </div>
              <h3 className="event-card__title">Haiku Hackathon</h3>
              <p className="event-card__desc">
                A hackathon at Satbayev University, Almaty. Teams built, iterated, and pitched
                over two days — cash prizes for the top three.
              </p>
              <span className="event-card__link event-card__link--toggle">
                {galleryOpen ? 'Hide gallery ↑' : 'View gallery ↓'}
              </span>
            </button>

            <div id="haiku-gallery">
              <HaikuGallery open={galleryOpen} />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
