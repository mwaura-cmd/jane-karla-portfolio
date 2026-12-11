import { Link } from 'react-router';
import { Action, Photo, Reveal, Title } from '../components/Editorial';
import { OpeningReveal } from '../components/OpeningReveal';
import { SelectedCarousel } from '../components/SelectedCarousel';
import { model } from '../data/modelData';
import { categories, categoryOrder, heroImageSizes, heroPhoto, photoById, photoRoles, portfolio, portfolioLink } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';

export default function Home() {
  const copy = siteConfig.home;
  const selected = photoRoles.selected.flatMap((id) => portfolio.find((photo) => photo.id === id) ?? []);

  return (
    <>
      <OpeningReveal />
      <section className="home-hero" aria-label="Modeling portfolio introduction">
        <div className="home-hero-media">
          <Photo photo={heroPhoto} sizes={heroImageSizes} priority />
        </div>
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <Title as="h1" lines={model.displayName} className="hero-title" />
            <p className="hero-tagline">{model.tagline}</p>
            <p className="hero-statement">{copy.heroStatement}</p>
            <div className="hero-actions flex flex-wrap">
              <Action to="/portfolio" variant="filled">View portfolio</Action>
              <Action to="/contact">Book {model.name}</Action>
            </div>
          </div>
        </div>
      </section>

      {selected.length > 0 && (
        <section id="selected-work" className="home-selected paper section-pad">
          <div className="wrap">
            <Reveal className="section-lead section-lead--row">
              <Title lines={copy.selectedHeading} />
              <Action to="/portfolio" variant="text">Open the model book</Action>
            </Reveal>
            <SelectedCarousel photos={selected} />
          </div>
        </section>
      )}

      <section className="home-disciplines section-pad">
        <div className="wrap">
          <Reveal className="section-lead">
            <Title lines={copy.disciplinesHeading} />
          </Reveal>
          <div className="discipline-grid">
            {categoryOrder.map((key) => {
              const category = categories[key];
              return (
                <Link to={portfolioLink({ category: key })} className="discipline-link" key={key}>
                  <div className="discipline-image image-zoom">
                    <Photo photo={photoById(category.cover)} sizes="(max-width: 699px) 92vw, 49vw" />
                  </div>
                  <div className="discipline-caption">
                    <h3>{category.name}</h3>
                  </div>
                </Link>
              );
            })}
            <Link to="/runway" className="discipline-link">
              <div className="discipline-image image-zoom">
                <Photo photo={photoById(photoRoles.runway)} sizes="(max-width: 699px) 87vw, 42vw" />
              </div>
              <div className="discipline-caption">
                <h3>Runway</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="introduction" className="home-intro paper section-pad">
        <div className="wrap split">
          <div className="intro-portrait editorial-frame">
            <Photo photo={photoById(photoRoles.introduction)} sizes="(max-width: 699px) 92vw, 44vw" />
          </div>
          <Reveal className="intro-copy">
            <Title lines={siteConfig.headings.about} />
            {model.biography[0] && <p className="lead">{model.biography[0]}</p>}
            <Action to="/about" variant="text">View profile</Action>
          </Reveal>
        </div>
      </section>

      <section className="home-book editorial-overlay section-pad">
        <div className="overlay-media">
          <Photo photo={photoById(photoRoles.contact)} sizes="100vw" />
        </div>
        <Reveal className="wrap home-book-copy">
          <Title lines={copy.invitation} />
          <Action to="/contact" variant="filled">Booking enquiries</Action>
        </Reveal>
      </section>
    </>
  );
}
