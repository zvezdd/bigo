import { useEffect, useRef, useState } from 'react';

const BASE = `${import.meta.env.BASE_URL}gallery/haiku-2026`;

const photos = [
  { src: `${BASE}/01-group.png`, alt: 'Haiku Hackathon 2026 — group photo in front of the main screen' },
  { src: `${BASE}/02-winners-1st.png`, alt: '1st place winners with diplomas' },
  { src: `${BASE}/03-winners-2nd.png`, alt: '2nd place winners with diplomas' },
  { src: `${BASE}/04-winners-3rd.png`, alt: '3rd place winners with diplomas' },
  { src: `${BASE}/05-pitch-birgebuy.png`, alt: 'Team pitching BirgeBuy on stage' },
  { src: `${BASE}/06-organizers.png`, alt: 'Organizers at the venue' },
  { src: `${BASE}/07-speaker-mic.png`, alt: 'Participant speaking with a microphone' },
  { src: `${BASE}/08-fun-break.png`, alt: 'Participants during a break' },
  { src: `${BASE}/09-pitch-family-account.png`, alt: 'Family account project pitch' },
  { src: `${BASE}/10-pitch-hivebuy.png`, alt: 'HiveBuy team pitching on stage' },
  { src: `${BASE}/11-team-work.png`, alt: 'Team collaborating at a laptop' },
  { src: `${BASE}/12-mentor-team.png`, alt: 'Mentor consulting with a team' },
  { src: `${BASE}/13-team-collab.png`, alt: 'Team reviewing work together' },
  { src: `${BASE}/14-hacking.png`, alt: 'Participants hacking at their stations' },
  { src: `${BASE}/15-team-photo.png`, alt: 'Team photo at the hackathon' },
  { src: `${BASE}/16-audience.png`, alt: 'Audience watching presentations' },
];

const SLOTS = 4;
const ROTATE_MS = 3500;
const STAGGER_MS = 600;

function Slot({ startIndex, delayMs }) {
  const [step, setStep] = useState(0);
  const [layers, setLayers] = useState(() => [
    { id: 0, index: startIndex % photos.length },
  ]);

  useEffect(() => {
    let intervalId = null;
    const timeoutId = setTimeout(() => {
      const advance = () => setStep((s) => s + 1);
      advance();
      intervalId = setInterval(advance, ROTATE_MS);
    }, delayMs);
    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [delayMs]);

  useEffect(() => {
    if (step === 0) return;
    const nextIndex = (startIndex + step * SLOTS) % photos.length;
    setLayers((prev) => {
      const top = prev[prev.length - 1];
      if (top?.index === nextIndex) return prev;
      return [{ id: step, index: nextIndex }];
    });
  }, [step, startIndex]);

  const current = layers[layers.length - 1];
  const photo = photos[current.index];

  return (
    <div className="haiku-slot">
      <img
        key={current.id}
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="haiku-slot__img"
      />
    </div>
  );
}

export default function HaikuGallery({ open }) {
  const wrapperRef = useRef(null);
  const [height, setHeight] = useState(0);
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const el = wrapperRef.current;
    if (!el) return;
    const measure = () => setHeight(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted, open]);

  return (
    <div
      className={`haiku-gallery ${open ? 'haiku-gallery--open' : ''}`}
      style={{ maxHeight: open ? height : 0 }}
      onTransitionEnd={() => {
        if (!open) setMounted(false);
      }}
      aria-hidden={!open}
    >
      <div ref={wrapperRef} className="haiku-gallery__inner">
        {mounted && (
          <div className="haiku-gallery__strip">
            {Array.from({ length: SLOTS }, (_, i) => (
              <Slot key={i} startIndex={i} delayMs={i * STAGGER_MS} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
