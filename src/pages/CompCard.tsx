import { useRef, useState } from 'react';
import { Printer } from 'lucide-react';
import { Photo, Title } from '../components/Editorial';
import { ModelStats } from '../components/ModelStats';
import { bookingPhoneUrl, bookingUrl, model } from '../data/modelData';
import { photoById, photoRoles } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';

export default function CompCard() {
  const sheets = useRef<HTMLDivElement>(null);
  const [preparing, setPreparing] = useState(false);
  const phoneUrl = bookingPhoneUrl();

  async function printCard() {
    setPreparing(true);
    try {
      const images = Array.from(sheets.current?.querySelectorAll('img') ?? []);
      await Promise.all([document.fonts.ready, ...images.map((image) => image.decode().catch(() => undefined))]);
      window.print();
    } finally {
      setPreparing(false);
    }
  }

  return (
    <div className="paper comp-page section-pad">
      <div className="wrap">
        <div className="comp-heading">
          <Title as="h1" lines={siteConfig.headings.compCard} />
          <button className="action action--outline" type="button" onClick={printCard} disabled={preparing}>
            <Printer size={16} aria-hidden="true" /> {preparing ? 'Preparing…' : 'Print / save as PDF'}
          </button>
        </div>
        <div className="comp-sheets" ref={sheets}>
          <section className="comp-sheet comp-front" aria-label="Comp card front">
            <div className="comp-front-photo portrait-frame editorial-frame">
              <Photo photo={photoById(photoRoles.compFront)} sizes="min(39vw, 358px)" priority />
            </div>
            <div className="comp-front-copy">
              <p className="comp-front-name">{model.name}</p>
              <p className="comp-front-specialties">{model.tagline}</p>
            </div>
          </section>
          <section className="comp-sheet comp-back" aria-label="Comp card back">
            <div className="comp-back-images">
              {photoRoles.compBack.map((id) => (
                <div className="portrait-frame editorial-frame" key={id}>
                  <Photo photo={photoById(id)} sizes="(max-width: 620px) 44vw, 195px" eager />
                </div>
              ))}
            </div>
            <div className="comp-data">
              <div className="comp-identity">
                <p className="comp-back-name">{model.name}</p>
                {model.location && <p>{model.location}</p>}
                {model.representation && <p>{model.representation}</p>}
                {model.bookingEmail && <a href={bookingUrl()}>{model.bookingEmail}</a>}
                {phoneUrl && <a href={phoneUrl}>{model.bookingPhone}</a>}
              </div>
              <ModelStats />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
