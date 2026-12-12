import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import { model } from '../data/modelData';
import { getPageMeta, siteConfig } from '../data/siteConfig';
import { withBase } from '../data/sitePaths';
import { OpeningReveal } from './OpeningReveal';
import { ThemeToggle } from './ThemeToggle';

const mainLinks = [
  ['/', 'Home'],
  ['/portfolio', 'Portfolio'],
  ['/about', 'About'],
  ['/runway', 'Runway'],
  ['/contact', 'Contact'],
];

const castingLinks = [
  ['/digitals', 'Digitals'],
  ['/comp-card', 'Comp card'],
];

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="wordmark" onClick={onClick}>
      <img className="wordmark-logo" src={withBase('/favicon.png?v=3', import.meta.env.BASE_URL)} alt="" width={32} height={32} />
      {model.name}
    </Link>
  );
}

export function InstagramLink() {
  if (!siteConfig.social.instagramUrl) return null;
  return (
    <a href={siteConfig.social.instagramUrl} className="instagram-link">
      <span className="instagram-glyph" aria-hidden="true" />
      <span>Instagram</span>
    </a>
  );
}

function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16);
  const toggle = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const track = () => setScrolled(window.scrollY > 16);
    track();
    window.addEventListener('scroll', track, { passive: true });
    return () => window.removeEventListener('scroll', track);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`site-header ${!home || open || scrolled ? 'site-header--solid' : ''}`}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <div className="header-inner">
        <Wordmark onClick={() => setOpen(false)} />
        <nav aria-label="Main navigation" id="main-navigation" className={`main-nav${open ? ' main-nav--open' : ''}`}>
          {mainLinks.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          {castingLinks.map(([to, label]) => (
            <NavLink key={to} to={to} className="mobile-nav-only" onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <ThemeToggle />
          <button className="menu-toggle icon-button" type="button" aria-expanded={open} aria-controls="main-navigation"
            ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={23} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={23} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-identity">
            <Wordmark />
            <p>{model.tagline}</p>
          </div>
          <nav className="footer-nav" aria-label="Casting and contact">
            {castingLinks.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
            <Link to="/contact">Bookings</Link>
            <InstagramLink />
            {siteConfig.social.tiktok.url && <a href={siteConfig.social.tiktok.url}>TikTok</a>}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const lastPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  const home = pathname === '/';

  useEffect(() => {
    const { title, description } = getPageMeta(pathname);
    document.title = title;
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')
      .forEach((tag) => tag.setAttribute('content', description));
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')
      .forEach((tag) => tag.setAttribute('content', title));

    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (link) link.href = new URL(withBase(pathname, import.meta.env.BASE_URL), link.href).href;
    if (link && ogUrl) ogUrl.setAttribute('content', link.href);

    if (lastPath.current !== pathname) {
      if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
      main.current?.focus({ preventScroll: true });
      lastPath.current = pathname;
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {home && <OpeningReveal />}
      <Header home={home} />
      <main id="main-content" tabIndex={-1} ref={main} className={home ? 'site-main site-main--home' : 'site-main'}>
        <div className="page-transition" key={pathname}>{children}</div>
      </main>
      <Footer />
    </>
  );
}
