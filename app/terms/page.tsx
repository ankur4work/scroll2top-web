import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="legal-shell">
      <div className="legal-card">
        <span className="eyebrow">Legal</span>
        <h1>Terms of Service</h1>
        <p>
          These Terms of Service govern the use of SCT Scroll To Top by merchants and store operators.
        </p>

        <section>
          <h2>Use of the app</h2>
          <p>
            By installing or using the app, you agree to use it in accordance with Shopify policies and applicable laws.
          </p>
        </section>

        <section>
          <h2>Service availability</h2>
          <p>
            Features and availability may be updated, improved, or discontinued over time as part of ongoing service maintenance.
          </p>
        </section>

        <section>
          <h2>Merchant responsibility</h2>
          <p>
            Merchants are responsible for reviewing the app before installation and ensuring it fits their store needs and compliance obligations.
          </p>
        </section>

        <section>
          <h2>Limitation of liability</h2>
          <p>
            To the extent permitted by law, the service is provided as-is without guarantees of uninterrupted availability or suitability for every use case.
          </p>
        </section>

        <section>
          <h2>Support contact</h2>
          <p>
            For app support or questions about these terms, contact <a href="mailto:scrolltop5151@outlook.com">scrolltop5151@outlook.com</a>.
          </p>
        </section>

        <div className="legal-actions">
          <Link href="/">Back to home</Link>
          <Link href="/privacy-policy">View privacy policy</Link>
        </div>
      </div>
    </main>
  );
}
