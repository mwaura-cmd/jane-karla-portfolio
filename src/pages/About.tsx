import { Action, Photo, Title } from '../components/Editorial';
import { ModelStats } from '../components/ModelStats';
import { model } from '../data/modelData';
import { photoById, photoRoles } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';

export default function About() {
  const facts = [
    ['Professional base', model.location],
    ['Specialties', model.specialties.join(' · ')],
    ['Experience', model.experience],
    ['Professional interests', model.interests],
    ['Representation', model.representation],
  ].filter(([, value]) => value);

  return (
    <div className="about-page paper section-pad">
      <div className="wrap split about-split">
        <div className="about-copy">
          <Title as="h1" lines={siteConfig.headings.about} />
          {model.biography.map((text, index) => <p className="lead" key={index}>{text}</p>)}
          {facts.length > 0 && (
            <dl className="profile-facts">
              {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          {model.accomplishments.length > 0 && (
            <section className="profile-achievements">
              <h2>Selected accomplishments</h2>
              <ul>{model.accomplishments.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
          <ModelStats />
          <div className="casting-links">
            <Action to="/digitals" variant="text">Model digitals</Action>
            <Action to="/contact" variant="text">Bookings</Action>
          </div>
        </div>
        <div className="about-photo portrait-frame editorial-frame">
          <Photo photo={photoById(photoRoles.about)} sizes="(max-width: 699px) 92vw, 45vw" priority />
        </div>
      </div>
    </div>
  );
}
