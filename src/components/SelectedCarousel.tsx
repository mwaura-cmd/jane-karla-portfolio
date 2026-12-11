import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { categories, portfolioLink, type PortfolioPhoto } from '../data/portfolioData';
import { Photo } from './Editorial';

type Drag = { pointerId: number; startX: number; startScroll: number; moved: boolean };

export function SelectedCarousel({ photos }: { photos: PortfolioPhoto[] }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const trackId = useId();
  const [edges, setEdges] = useState({ start: true, end: true });

  function updateEdges() {
    const element = track.current;
    if (!element) return;
    const start = element.scrollLeft < 2;
    const end = element.scrollWidth - element.clientWidth - element.scrollLeft < 2;
    setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    updateEdges();
    return () => observer.disconnect();
  }, []);

  function step(direction: -1 | 1) {
    const element = track.current;
    const firstSlide = element?.firstElementChild as HTMLElement | null;
    if (!element || !firstSlide) return;

    const limit = element.scrollWidth - element.clientWidth;
    const stops = Array.from(element.children, (slide) =>
      Math.min(limit, (slide as HTMLElement).offsetLeft - firstSlide.offsetLeft));
    const current = element.scrollLeft;
    const left = direction === 1
      ? stops.find((stop) => stop > current + 2) ?? limit
      : stops.reverse().find((stop) => stop < current - 2) ?? 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    suppressClick.current = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.ctrlKey || event.metaKey || (edges.start && edges.end)) return;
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
    <div className="selected-carousel" role="region" aria-label="Selected work photographs">
      <ul id={trackId} className="selected-track" ref={track} tabIndex={0} aria-label="Scroll through selected photographs"
        onScroll={updateEdges}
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
            step(event.key === 'ArrowLeft' ? -1 : 1);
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
      {!(edges.start && edges.end) && (
        <div className="carousel-controls">
          <button className="icon-button carousel-control" type="button" aria-controls={trackId}
            aria-label="Previous photograph" disabled={edges.start} onClick={() => step(-1)}>
            <ChevronLeft size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button className="icon-button carousel-control" type="button" aria-controls={trackId}
            aria-label="Next photograph" disabled={edges.end} onClick={() => step(1)}>
            <ChevronRight size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
