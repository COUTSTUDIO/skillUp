import { Container } from '../../components/ui';
import BrandMark from './BrandMark';

export default function Footer({ brand, content }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground pb-10 pt-section-sm text-inverse">
      <Container>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-block rounded-sm"><BrandMark variant="inverse" /><span className="sr-only">Back to top</span></a>
            <p className="type-small mt-5 max-w-measure-tight text-inverse-muted">{content.description}</p>
          </div>

          {content.columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="lg:col-span-3">
              <h2 className="type-caption text-inverse-muted">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => <li key={link.label}><a href={link.href} className="type-small text-inverse transition-colors duration-fast ease-standard hover:text-primary">{link.label}</a></li>)}
              </ul>
            </nav>
          ))}

          <nav aria-label="Social" className="lg:col-span-1">
            <h2 className="type-caption text-inverse-muted">Social</h2>
            <ul className="mt-5 space-y-3">
              {content.social.map((link) => <li key={link.label}><a href={link.href} className="type-small text-inverse transition-colors duration-fast ease-standard hover:text-primary">{link.label}</a></li>)}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-inverse-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-caption text-inverse-muted">© {year} {brand.name} Education. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {content.legal.map((link) => <li key={link.label}><a href={link.href} className="type-caption text-inverse-muted transition-colors duration-fast ease-standard hover:text-inverse">{link.label}</a></li>)}
          </ul>
        </div>
      </Container>
    </footer>
  );
}