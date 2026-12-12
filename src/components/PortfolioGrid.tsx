import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { categories, type Category, type PortfolioPhoto, type PortfolioView } from '../data/portfolioData';
import { Photo } from './Editorial';

function ImageLightbox({ photos, index, onMove, onDismiss }: {
  photos: PortfolioPhoto[];
  index: number;
  onMove: (index: number) => void;
  onDismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  const current = photos[index];

  useLayoutEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  function move(offset: number) {
    if (!closing) onMove((index + offset + photos.length) % photos.length);
  }

  function dismiss() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) onDismiss();
    else setClosing(true);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <dialog
      className="lightbox"
      ref={dialog}
      aria-label="Portfolio photograph viewer"
      data-closing={closing || undefined}
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onKeyDown={onKeyDown}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && !event.nativeEvent.pseudoElement && event.animationName === 'lightbox-out') {
          onDismiss();
        }
      }}
    >
      <div className="lightbox-panel">
        <div className="lightbox-top">
          <button type="button" ref={closeButton} className="icon-button" aria-label="Close image" onClick={dismiss}>
            <X aria-hidden="true" strokeWidth={1.5} />
          </button>
        </div>
        <figure className="lightbox-figure">
          <div className="lightbox-image">
            <Photo key={current.id} photo={current} sizes="(max-width: 700px) 96vw, 82vw" eager />
          </div>
          <figcaption className="lightbox-caption" aria-live="polite">
            <div>
              <span className="lightbox-title">{current.title}</span>
              {current.description && <p>{current.description}</p>}
              {current.photographer && current.creditUrl && <a href={current.creditUrl}>Photo source · {current.photographer}</a>}
            </div>
            <span className="lightbox-count">{index + 1} / {photos.length}</span>
          </figcaption>
        </figure>
        {photos.length > 1 && (
          <div className="lightbox-controls">
            <button type="button" className="icon-button" aria-label="Previous image" onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" strokeWidth={1.5} />
            </button>
            <button type="button" className="icon-button" aria-label="Next image" onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

const collectionWidths = { 'high-fashion': 30, commercial: 45 };
const editorialWidths = [30, 58, 45, 45];

export function PortfolioGrid({ photos, view = 'book', discipline, selection }: {
  photos: PortfolioPhoto[];
  view?: PortfolioView;
  discipline?: Category;
  selection?: { id: string | null; onChange: (id: string | null) => void };
}) {
  const [localPhoto, setLocalPhoto] = useState<string | null>(null);
  const selectedId = selection ? selection.id : localPhoto;
  const activeIndex = photos.findIndex((photo) => photo.id === selectedId);
  const activePhoto = photos[activeIndex];
  const changePhoto = selection?.onChange ?? setLocalPhoto;
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const openedBy = useRef<string | null>(null);
  const lastViewed = useRef<string | null>(null);
  const contactSheet = view === 'contact-sheet';
  const layout = contactSheet ? undefined : discipline;

  useLayoutEffect(() => {
    if (activePhoto) {
      lastViewed.current = activePhoto.id;
    } else if (lastViewed.current) {
      buttons.current.get(openedBy.current ?? lastViewed.current)?.focus();
      lastViewed.current = null;
      openedBy.current = null;
    }
  }, [activePhoto]);

  if (!photos.length) return <p className="empty-state">No photos in this collection.</p>;

  return (
    <>
      <div className={`gallery-grid${contactSheet ? ' gallery-grid--contact-sheet' : ''}`} data-discipline={layout}>
        {photos.map((photo, index) => {
          const feature = photo.featured && !contactSheet && !layout;
          const imageStyle = photo.category === 'high-fashion' ? 'editorial-frame' : 'image-zoom';
          const desktopWidth = layout === 'editorial'
            ? editorialWidths[index % editorialWidths.length]
            : layout ? collectionWidths[layout] : feature ? 58 : 30;
          const mobileSizes = layout === 'commercial'
            ? '(max-width: 419px) 94vw, (max-width: 599px) 46vw'
            : '(max-width: 599px) 94vw';
          const sizes = contactSheet
            ? '(max-width: 599px) 46vw, (max-width: 899px) 31vw, 23vw'
            : `${mobileSizes}, (max-width: 899px) ${layout === 'editorial' ? desktopWidth : 46}vw, ${desktopWidth}vw`;
          return (
            <figure className={`gallery-item${feature ? ' gallery-item--feature' : ''}`} key={photo.id}>
              <button className={contactSheet ? 'gallery-image' : `gallery-image ${imageStyle}`} type="button" aria-label={`Enlarge ${photo.title}`}
                ref={(button) => {
                  if (button) buttons.current.set(photo.id, button);
                  else buttons.current.delete(photo.id);
                }}
                onClick={() => { openedBy.current = photo.id; changePhoto(photo.id); }}>
                <Photo photo={photo} sizes={sizes} eager={index < 2} />
                {!contactSheet && <span className="gallery-expand" aria-hidden="true"><Maximize2 size={16} strokeWidth={1.5} /></span>}
              </button>
              <figcaption className="gallery-caption">
                <span>{photo.title}</span>
                <span>{categories[photo.category].name}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      {activePhoto && (
        <ImageLightbox photos={photos} index={activeIndex}
          onMove={(index) => changePhoto(photos[index].id)} onDismiss={() => changePhoto(null)} />
      )}
    </>
  );
}
