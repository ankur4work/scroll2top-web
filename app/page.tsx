import Image from 'next/image';

const installUrl = 'https://apps.shopify.com/sct-scroll-to-top-1';
const logoUrl = 'https://cdn.shopify.com/app-store/listing_images/e9136140f5551bf2340e582b38197bc3/icon/CKjq-7yJy5MDEAE=.png';

const features = [
  {
    title: 'Smooth storefront navigation',
    description: 'Give visitors a faster way to return to the top of long product, collection, and content pages.',
  },
  {
    title: 'Clean visual integration',
    description: 'Designed to feel natural inside modern Shopify storefronts without adding visual clutter.',
  },
  {
    title: 'Easy merchant setup',
    description: 'Install quickly and improve the browsing experience with a simple, polished enhancement.',
  },
];

const steps = [
  'Install SCT Scroll To Top from the Shopify App Store.',
  'Let the app add a clean scroll-to-top experience to your storefront.',
  'Give shoppers smoother navigation across long pages and sections.',
];

const faqs = [
  {
    question: 'What does SCT Scroll To Top do?',
    answer: 'It adds a smooth scroll-to-top button to help customers navigate long Shopify storefront pages more comfortably.',
  },
  {
    question: 'Who is this app for?',
    answer: 'It is ideal for merchants with long product pages, large collections, blog content, or storefront sections where returning to the top should be quick and easy.',
  },
  {
    question: 'How can I get support?',
    answer: 'You can contact Ali Ashraf anytime at scrolltop5151@outlook.com for questions, support, or feedback.',
  },
];

export default function HomePage() {
  return (
    <main className="landing-shell">
      <section className="hero-surface" id="home">
        <header className="site-header">
          <div className="brand-lockup">
            <div className="brand-logo-wrap">
              <Image src={logoUrl} alt="SCT Scroll To Top logo" width={44} height={44} priority />
            </div>
            <div className="brand-text">
              <strong>SCT Scroll To Top</strong>
              <span>Shopify App</span>
            </div>
          </div>

          <nav className="site-nav">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-cta" href={installUrl} target="_blank" rel="noreferrer">
            Install app
          </a>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <span className="section-label">Shopify storefront enhancement</span>
            <h1>Make long store pages easier to navigate.</h1>
            <p className="hero-description">
              SCT Scroll To Top adds a smooth, elegant button that helps visitors jump back to the top of your storefront in one click.
            </p>
            <p className="hero-subcopy">
              Built for merchants who want better usability, cleaner navigation, and a more polished shopping experience.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={installUrl} target="_blank" rel="noreferrer">
                Install on Shopify
              </a>
              <a className="secondary-button" href="#privacy">
                Privacy policy
              </a>
            </div>
            <div className="hero-points">
              <span>No cluttered setup</span>
              <span>Clean Shopify-friendly feel</span>
              <span>Direct merchant support</span>
            </div>
          </div>

          <div className="hero-media-card">
            <div className="dashboard-shot main-shot">
              <Image src="/images/hero-1.webp" alt="SCT Scroll To Top app preview" fill className="dashboard-image" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="content-wrap" id="features">
        <div className="section-heading centered">
          <span className="section-label">Features</span>
          <h2>A cleaner way to improve storefront usability</h2>
          <p>
            Designed for merchants who want simple navigation improvements that feel premium, useful, and easy for shoppers to understand.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">•</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-wrap showcase-section">
        <div className="showcase-grid">
          <div className="showcase-copy">
            <span className="section-label">Storefront preview</span>
            <h2>Large screenshots, shown like a real product page</h2>
            <p>
              Your visuals work best when treated like product screenshots, not tiny image cards. This layout gives them the same cleaner, product-led feeling as modern Shopify app landing pages.
            </p>
            <a className="inline-link" href={installUrl} target="_blank" rel="noreferrer">
              View app listing
            </a>
          </div>
          <div className="dashboard-shot secondary-shot">
            <Image src="/images/hero-2.webp" alt="Storefront usability preview" fill className="dashboard-image" />
          </div>
        </div>
      </section>

      <section className="content-wrap" id="how-it-works">
        <div className="section-heading centered">
          <span className="section-label">How it works</span>
          <h2>Simple from install to storefront experience</h2>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step}>
              <div className="step-number">0{index + 1}</div>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-wrap highlight-band">
        <div className="highlight-card">
          <div>
            <span className="section-label">Why merchants like it</span>
            <h2>Better navigation without hurting store design</h2>
            <p>
              SCT Scroll To Top focuses on one useful improvement: helping customers move faster through long pages while keeping the storefront feeling clean and modern.
            </p>
          </div>
          <div className="dashboard-shot compact-shot">
            <Image src="/images/hero-3.webp" alt="Shopify experience preview" fill className="dashboard-image" />
          </div>
        </div>
      </section>

      <section className="content-wrap legal-grid" id="privacy">
        <article className="legal-card">
          <span className="section-label">Privacy Policy</span>
          <h2>Privacy Policy</h2>
          <p>
            SCT Scroll To Top uses limited store or technical information only when needed to operate the app, maintain performance, provide support, and resolve service issues.
          </p>
          <p>
            Merchant information is not sold. Information is handled only for app functionality, support, maintenance, and reasonable legal compliance where required.
          </p>
        </article>

        <article className="legal-card">
          <span className="section-label">Terms of Service</span>
          <h2>Terms</h2>
          <p>
            By using the app, merchants agree to use it in accordance with Shopify policies and applicable laws. Features may be improved or updated over time as part of ongoing maintenance.
          </p>
          <p>
            The app is provided as-is to the extent permitted by law, and merchants should review it to confirm it suits their storefront needs.
          </p>
        </article>
      </section>

      <section className="content-wrap" id="faq">
        <div className="section-heading centered">
          <span className="section-label">FAQ</span>
          <h2>Frequently asked questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <article className="faq-card" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-wrap" id="contact">
        <div className="cta-panel">
          <div>
            <span className="section-label">Contact & install</span>
            <h2>Ready to improve storefront navigation?</h2>
            <p>
              Contact Ali Ashraf at <a href="mailto:scrolltop5151@outlook.com">scrolltop5151@outlook.com</a> or install the app directly from the Shopify App Store.
            </p>
          </div>
          <div className="cta-actions">
            <a className="primary-button" href={installUrl} target="_blank" rel="noreferrer">
              Install app
            </a>
            <a className="secondary-button" href="mailto:scrolltop5151@outlook.com">
              Email support
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
