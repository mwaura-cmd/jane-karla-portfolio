import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { Action, Title } from '../components/Editorial';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { categories, categoryOrder, photoRoles, portfolio, portfolioLink, type Category, type PortfolioView } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';

const openingOrder = new Map(photoRoles.bookOpening.map((id, rank) => [id, rank]));
const remaining = openingOrder.size;
const book = [...portfolio].sort((a, b) => (openingOrder.get(a.id) ?? remaining) - (openingOrder.get(b.id) ?? remaining));
const layouts: { id: PortfolioView; label: string }[] = [
  { id: 'book', label: 'Book' },
  { id: 'contact-sheet', label: 'Contact sheet' },
];

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const requested = params.get('category');
  const active = categoryOrder.find((category) => category === requested);
  const view = params.get('view') === 'contact-sheet' ? 'contact-sheet' : 'book';
  const photos = active ? book.filter((photo) => photo.category === active) : book;
  const filters: (Category | undefined)[] = [undefined, ...categoryOrder];
  const photoId = params.get('photo');

  function selectPhoto(id: string | null) {
    if (!id && state?.fromPortfolioGrid) {
      navigate(-1);
      return;
    }
    const next = new URLSearchParams(params);
    if (id) next.set('photo', id);
    else next.delete('photo');

    setParams(next, {
      replace: photoId !== null,
      preventScrollReset: true,
      state: { fromPortfolioGrid: id !== null && (photoId === null || state?.fromPortfolioGrid === true) },
    });
  }

  return (
    <div className="wrap portfolio-page section-pad">
      <div className="page-intro">
        <Title as="h1" lines={siteConfig.headings.portfolio} />
        <nav className="book-casting" aria-label="Casting materials">
          <Action to="/digitals" variant="text">Digitals</Action>
          <Action to="/comp-card" variant="text">Comp card</Action>
        </nav>
      </div>
      <nav className="portfolio-filters" aria-label="Filter portfolio by discipline">
        {filters.map((category) => (
          <Link key={category ?? 'all'} to={portfolioLink({ category, view })} preventScrollReset
            aria-current={active === category ? 'true' : undefined}>
            {category ? categories[category].name : 'All work'}
          </Link>
        ))}
      </nav>
      <div className="book-tools">
        <p className="book-count" aria-live="polite">{photos.length} {photos.length === 1 ? 'image' : 'images'}</p>
        <nav className="book-views" aria-label="Gallery layout">
          {layouts.map((layout) => (
            <Link to={portfolioLink({ category: active, view: layout.id })} key={layout.id}
              preventScrollReset aria-current={layout.id === view ? 'true' : undefined}>
              {layout.label}
            </Link>
          ))}
        </nav>
      </div>
      <PortfolioGrid key={`${active ?? 'all'}-${view}`} photos={photos} view={view} discipline={active}
        selection={{ id: photoId, onChange: selectPhoto }} />
    </div>
  );
}
