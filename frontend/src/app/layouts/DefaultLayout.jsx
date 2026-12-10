import Footer from './Footer';
import Navbar from './Navbar';

export default function DefaultLayout({ children, brand, navLinks, footer }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-foreground focus:px-5 focus:py-3 focus:text-small focus:text-background">
        Skip to content
      </a>
      <Navbar links={navLinks} brandName={brand.name} />
      <main id="main">{children}</main>
      <Footer brand={brand} content={footer} />
    </>
  );
}