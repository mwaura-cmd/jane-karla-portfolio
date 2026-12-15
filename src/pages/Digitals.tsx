import { Action, Photo, Title } from '../components/Editorial';
import { ModelStats } from '../components/ModelStats';
import { model } from '../data/modelData';
import { siteConfig } from '../data/siteConfig';

export default function Digitals() {
  return (
    <div className="paper section-pad">
      <div className="wrap">
        <div className="page-intro">
          <Title as="h1" lines={siteConfig.headings.digitals} />
        </div>
        <ModelStats />
        <div className="digitals-grid">
          {model.digitals.map((digital) => digital.src ? (
            <figure key={digital.id}>
              <div className="digital-image portrait-frame editorial-frame">
                <Photo photo={{ src: digital.src, alt: digital.alt ?? digital.label }} />
              </div>
              <figcaption>{digital.label}</figcaption>
            </figure>
          ) : null)}
        </div>
        <div className="casting-links"><Action to="/comp-card" variant="text">View comp card</Action></div>
      </div>
    </div>
  );
}
