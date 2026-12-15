import { Action, Photo, Title } from '../components/Editorial';
import { model } from '../data/modelData';
import { photoById, photoRoles } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';

export default function Runway() {
  const { experience, organizations, showcase } = model.runway;

  return (
    <div className="about-page paper section-pad">
      <div className="wrap split about-split">
        <div className="about-copy">
          <Title as="h1" lines={siteConfig.headings.runway} />
          <p className="lead">{experience}</p>
          <section className="profile-achievements">
            <h2>Showcase</h2>
            <p>{showcase}</p>
          </section>
          <section className="profile-achievements">
            <h2>Organizations</h2>
            <ul>{organizations.map((organization) => <li key={organization}>{organization}</li>)}</ul>
          </section>
          <div className="casting-links">
            <Action to="/portfolio" variant="text">View the model book</Action>
            <Action to="/contact" variant="text">Booking enquiries</Action>
          </div>
        </div>
        <figure className="runway-portrait">
          <div className="portrait-frame editorial-frame">
            <Photo photo={photoById(photoRoles.runway)} sizes="(max-width: 699px) 92vw, 45vw" priority />
          </div>
          <figcaption>Red carpet look</figcaption>
        </figure>
      </div>
    </div>
  );
}
