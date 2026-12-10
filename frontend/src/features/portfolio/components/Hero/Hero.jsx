import { Button, Container } from '../../../../components/ui';
import { brand, hero } from '../../data/portfolioData';

/**
 * Hero
 *
 * Hero composition: centered editorial copy above a circular student focal
 * point, keeping the supplied profile cutout as the visual anchor.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="hero-grid relative isolate flex h-[100svh] min-h-0 flex-col overflow-hidden bg-dark-section pb-0 pt-[calc(var(--header-height)+1.5rem)] text-inverse lg:pt-[calc(var(--header-height)+2rem)]"
    >
      <div aria-hidden="true" className="hero-orbit absolute left-1/2 -z-10 -translate-x-1/2 rounded-full bg-primary-deep" />

      <img
        src="/images/profile.png"
        alt=""
        aria-hidden="true"
        className="hero-art pointer-events-none absolute bottom-0 left-1/2 z-0 -translate-x-1/2 object-contain object-bottom"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_65%,rgba(49,84,189,0.35),transparent_35%)]"
      />

      <div className="hero-annotation hero-annotation--mentorship" aria-label="Mentorship">
        <svg className="hero-annotation__icon" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 7c-7 0-12 5-12 12 0 4 2 7 5 9 2 1 3 3 3 6h8c0-3 1-5 3-6 3-2 5-5 5-9 0-7-5-12-12-12Z" />
          <path d="M20 39h8M21 43h6M24 1v3M7 10l3 2M41 10l-3 2M3 25h4M41 25h4" />
        </svg>
        <span>Mentorship</span>
        <svg className="hero-annotation__arrow" viewBox="0 0 100 54" aria-hidden="true">
          <path d="M4 7c25 0 45 8 57 22 8 9 17 15 31 17M84 37l9 9-13 1" />
        </svg>
      </div>

      <div className="hero-annotation hero-annotation--skills" aria-label="Industry-Ready Skills">
        <svg className="hero-annotation__icon" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="13" />
          <circle cx="24" cy="24" r="5" />
          <path d="M24 3v9M24 36v9M3 24h9M36 24h9M34 14l6-6M8 40l6-6" />
        </svg>
        <span>Industry-Ready Skills</span>
        <svg className="hero-annotation__arrow" viewBox="0 0 100 54" aria-hidden="true">
          <path d="M96 7c-25 0-45 8-57 22-8 9-17 15-31 17M16 37l-9 9 13 1" />
        </svg>
      </div>

      <div className="hero-annotation hero-annotation--projects" aria-label="Real-World Projects">
        <svg className="hero-annotation__icon" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M7 37V25M17 37V17M27 37V9M37 37V21" />
          <path d="M4 41h36" />
        </svg>
        <span>Real-World Projects</span>
        <svg className="hero-annotation__arrow" viewBox="0 0 100 54" aria-hidden="true">
          <path d="M4 47c26-2 43-13 52-27 7-10 18-16 34-16M79 3l12 1-6 10" />
        </svg>
      </div>

      <div className="hero-annotation hero-annotation--career" aria-label="Career Guidance">
        <svg className="hero-annotation__icon" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="14" />
          <path d="M24 14v10l7 5M24 4v5M24 39v5M4 24h5M39 24h5" />
        </svg>
        <span>Career Guidance</span>
        <svg className="hero-annotation__arrow" viewBox="0 0 100 54" aria-hidden="true">
          <path d="M96 47c-26-2-43-13-52-27C37 10 26 4 10 4M21 3 9 4l6 10" />
        </svg>
      </div>

      <Container className="relative z-10 flex flex-1 flex-col">
        <div className="relative flex min-h-0 flex-1 flex-col items-center text-center">
          <div className="w-full max-w-5xl">
            <p className="hero-enter mx-auto mb-4 inline-flex rounded-pill border border-primary/50 bg-primary/10 px-3 py-1.5 type-caption uppercase tracking-[0.1em] text-primary" style={{ '--stagger-index': 0 }}>
              {hero.eyebrow}
            </p>

            <h1 className="mx-auto max-w-[20ch] type-display text-[clamp(2.5rem,min(4.8vw,8svh),4.5rem)]">
              <span
                className="hero-enter block"
                style={{ '--stagger-index': 1 }}
              >
                {hero.headline}
              </span>

              <span
                className="hero-enter relative inline-block"
                style={{ '--stagger-index': 2 }}
              >
                {hero.headlineAccent}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 340 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.22em] left-0 h-[0.35em] w-full text-primary"
                >
                  <path
                    d="M3 12.5 C 78 4, 168 3.5, 337 8.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="11"
                    strokeLinecap="round"
                    className="underline-draw"
                  />
                </svg>
              </span>
            </h1>

            <p
              className="hero-enter mx-auto mt-5 max-w-[38rem] type-body-lg text-inverse-muted"
              style={{ '--stagger-index': 3 }}
            >
              {hero.supporting}
            </p>

            <div
              className="hero-enter mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:items-center"
              style={{ '--stagger-index': 4 }}
            >
              <Button
                href={hero.primaryCta.href}
                variant="primary"
                size="lg"
              >
                {hero.primaryCta.label}
              </Button>
            </div>

            <div
              className="hero-enter absolute bottom-4 left-0 hidden max-w-[13rem] text-left lg:block"
              style={{ '--stagger-index': 5 }}
            >
              <p className="type-caption text-primary">Learning modes</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {brand.learningModes.map((mode) => (
                  <span
                    key={mode}
                    className="type-small rounded-pill border border-white/20 bg-white/10 px-3 py-1 font-medium text-inverse"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}