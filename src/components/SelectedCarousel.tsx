import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router';
import { categories, portfolioLink, type PortfolioPhoto } from '../data/portfolioData';
import { Photo } from './Editorial';

type Drag = { pointerId: number; startX: number; startScroll: number; moved: boolean };
const motionPreference = '(prefers-reduced-motion: reduce)';
const slideInterval = 2000;

function slideStops(element: HTMLUListElement) {
  const slides = Array.from(element.children) as HTMLElement[];
  const first = slides[0]?.offsetLeft ?? 0;
  const limit = element.scrollWidth - element.clientWidth;
  return slides.map((slide) => Math.min(limit, slide.offsetLeft - first));
}

function scrollTrack(element: HTMLUListElement, left: number) {
  const reducedMotion = window.matchMedia(motionPreference).matches;
  element.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' });
}

export function SelectedCarousel({ photos }: { photos: PortfolioPhoto[] }) {
  const track = useRef<HTMLUListElement>(null);
  const rotationControl = useRef<HTMLButtonElement>(null);
  const requestedSlide = useRef<number | null>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const trackId = useId();
  const [position, setPosition] = useState({ start: true, end: true, slide: 0 });
  const [playing, setPlaying] = useState(() => !window.matchMedia(motionPreference).matches);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const canSlide = !(position.start && position.end);

  function updatePosition() {
    const element = track.current;
    if (!element) return;
    const left = element.scrollLeft;
    const stops = slideStops(element);
    const start = left < 2;
    const end = element.scrollWidth - element.clientWidth - left < 2;
    const nearest = stops.reduce((closest, stop, index) =>
      Math.abs(stop - left) < Math.abs(stops[closest] - left) ? index : closest, 0);
    const requested = requestedSlide.current;
    // At the end of a wide track, several photographs can share the final scroll stop.
    const slide = requested !== null && stops[requested] === stops[nearest] ? requested : nearest;
    setPosition((previous) => previous.start === start && previous.end === end && previous.slide === slide
      ? previous : { start, end, slide });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new ResizeObserver(updatePosition);
    const visibility = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.35), { threshold: 0.35 });
    const motion = window.matchMedia(motionPreference);
    const updateMotion = (event: MediaQueryListEvent) => { if (event.matches) setPlaying(false); };
    observer.observe(element);
    visibility.observe(element);
    motion.addEventListener('change', updateMotion);
    updatePosition();
    return () => {
      observer.disconnect();
      visibility.disconnect();
      motion.removeEventListener('change', updateMotion);
    };
  }, []);

  const step = useCallback((direction: -1 | 1, loop = false) => {
    const element = track.current;
    if (!element || !element.firstElementChild) return;

    requestedSlide.current = null;
    const limit = element.scrollWidth - element.clientWidth;
    const stops = slideStops(element);
    const current = element.scrollLeft;
    const left = direction === 1
      ? stops.find((stop) => stop > current + 2) ?? (loop ? 0 : limit)
      : stops.reverse().find((stop) => stop < current - 2) ?? 0;
    scrollTrack(element, left);
  }, []);

  useEffect(() => {
    if (!playing || !inView || hovering || !canSlide) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !drag.current) step(1, true);
    }, slideInterval);
    return () => window.clearInterval(timer);
  }, [playing, inView, hovering, canSlide, step]);

  function browse(direction: -1 | 1) {
    setPlaying(false);
    step(direction);
  }

  function showSlide(index: number) {
    const element = track.current;
    if (!element) return;
    setPlaying(false);
    requestedSlide.current = index;
    scrollTrack(element, slideStops(element)[index]);
    updatePosition();
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    suppressClick.current = false;
    requestedSlide.current = null;
    if (event.pointerType === 'touch') setPlaying(false);
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.ctrlKey || event.metaKey || !canSlide) return;
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: event.currentTarget.scrollLeft, moved: false };
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const offset = event.clientX - gesture.startX;
    const element = event.currentTarget;
    if (!gesture.moved) {
      if (Math.abs(offset) < 6) return;
      gesture.moved = true;
      setPlaying(false);
      suppressClick.current = true;
      element.dataset.dragging = 'true';
      element.setPointerCapture(event.pointerId);
    }
    element.scrollLeft = gesture.startScroll - offset;
  }

  function finishDrag(event: PointerEvent<HTMLUListElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return (
    <div className="selected-carousel" role="region" aria-roledescription="carousel" aria-label="Selected work photographs"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovering(true); }}
      onPointerLeave={() => setHovering(false)}
      onFocusCapture={(event) => {
        const target: Element = event.target;
        if (target !== rotationControl.current || target.matches(':focus-visible')) setPlaying(false);
      }}>
      {canSlide && (
        <div className="carousel-controls">
          <button className="icon-button carousel-control" type="button" ref={rotationControl} aria-controls={trackId}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying((previous) => !previous)}>
            {playing ? <Pause size={17} strokeWidth={1.5} aria-hidden="true" /> : <Play size={17} strokeWidth={1.5} aria-hidden="true" />}
          </button>
          <button className="icon-button carousel-control" type="button" aria-controls={trackId}
            aria-label="Previous photograph" disabled={position.start} onClick={() => browse(-1)}>
            <ChevronLeft size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button className="icon-button carousel-control" type="button" aria-controls={trackId}
            aria-label="Next photograph" disabled={position.end} onClick={() => browse(1)}>
            <ChevronRight size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      )}
      <ul id={trackId} className="selected-track" ref={track} tabIndex={0} aria-label="Scroll through selected photographs"
        onScroll={updatePosition}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onPointerLeave={(event) => { if (!drag.current?.moved) finishDrag(event); }}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
          suppressClick.current = false;
        }}
        onKeyDown={(event) => {
          if (event.target === event.currentTarget && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
            event.preventDefault();
            browse(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        {photos.map((photo) => {
          const fullFrame = photo.category === 'high-fashion';
          return (
            <li className="selected-slide" key={photo.id} data-discipline={photo.category}>
              <Link className="selected-link" to={portfolioLink({ category: photo.category, photo: photo.id })}>
                <div className={`selected-image ${fullFrame ? 'editorial-frame' : 'image-zoom'}`}>
                  <Photo photo={photo} sizes={`(max-width: 699px) 76vw, (max-width: 850px) 43vw, ${fullFrame ? 26 : 34}vw`} />
                </div>
                <span className="selected-caption">
                  <span>{photo.title}</span><span>{categories[photo.category].name}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {canSlide && (
        <div className="carousel-thumbnails" role="group" aria-label="Choose a photograph">
          {photos.map((photo, index) => (
            <button className="carousel-thumbnail" key={photo.id} type="button" aria-controls={trackId}
              aria-label={`Show ${photo.title}`} aria-current={position.slide === index ? 'true' : undefined}
              onClick={() => showSlide(index)}>
              <Photo photo={{ ...photo, alt: '' }} sizes="56px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
