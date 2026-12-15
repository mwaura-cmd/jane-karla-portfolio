import { Action, Photo, Title } from '../components/Editorial';
import { InstagramLink } from '../components/SiteShell';
import { bookingPhoneUrl, bookingUrl, model } from '../data/modelData';
import { photoById, photoRoles } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';

export default function Contact() {
  const brief = [
    `Hello ${model.name},`,
    '',
    'Project type:',
    'Shoot date:',
    'Location:',
    'Image usage:',
    '',
    'Thank you,',
  ].join('\r\n');
  const emailUrl = bookingUrl(`Booking enquiry for ${model.name}`, brief);
  const phoneUrl = bookingPhoneUrl();
  const { tiktok } = siteConfig.social;
  return (
    <div className="contact-page section-pad">
      <div className="wrap split contact-split">
        <div className="contact-copy">
          <Title as="h1" lines={siteConfig.headings.contact} />
          {(emailUrl || phoneUrl) && (
            <div className="booking-actions">
              {emailUrl && <a className="action action--filled" href={emailUrl}>Email {model.displayName[0]}</a>}
              {phoneUrl && <a className="action action--outline" href={phoneUrl}>Call {model.displayName[0]}</a>}
            </div>
          )}
          <div className="casting-links">
            <Action to="/digitals" variant="text">View digitals</Action>
            <Action to="/comp-card" variant="text">View comp card</Action>
          </div>
          <dl className="profile-facts">
            {emailUrl && (
              <div className="booking-email"><dt>Booking email</dt><dd><a href={emailUrl}>{model.bookingEmail}</a></dd></div>
            )}
            {phoneUrl && (
              <div><dt>Phone</dt><dd><a href={phoneUrl}>{model.bookingPhone}</a></dd></div>
            )}
            {siteConfig.social.instagramUrl && <div><dt>Instagram</dt><dd><InstagramLink /></dd></div>}
            {tiktok.name && (
              <div><dt>TikTok</dt><dd>{tiktok.url ? <a href={tiktok.url}>{tiktok.name}</a> : tiktok.name}</dd></div>
            )}
            {model.location && <div><dt>Professional base</dt><dd>{model.location}</dd></div>}
            {model.representation && <div><dt>Representation</dt><dd>{model.representation}</dd></div>}
          </dl>
          {siteConfig.social.professionalLinks.length > 0 && (
            <ul className="external-links">
              {siteConfig.social.professionalLinks.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
            </ul>
          )}
        </div>
        <div className="contact-photo portrait-frame editorial-frame">
          <Photo photo={photoById(photoRoles.contact)} sizes="(max-width: 699px) 92vw, 50vw" priority />
        </div>
      </div>
    </div>
  );
}
