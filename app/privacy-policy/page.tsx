import Link from 'next/link';

const appUrl = 'https://apps.shopify.com/sct-scroll-to-top-1';

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-shell">
      <div className="legal-card">
        <span className="eyebrow">Legal</span>
        <h1>Privacy Policy</h1>
        <p>
          SCT Scroll To Top respects merchant privacy and is committed to handling information responsibly.
        </p>

        <section>
          <h2>Information usage</h2>
          <p>
            The app may access limited store or technical information only as needed to provide core functionality,
            maintain performance, troubleshoot issues, and respond to merchant support requests.
          </p>
        </section>

        <section>
          <h2>Data sharing</h2>
          <p>
            Merchant information is not sold. Information is only used for operating, improving, and supporting the app.
          </p>
        </section>

        <section>
          <h2>Data retention</h2>
          <p>
            Information is retained only for as long as reasonably necessary to deliver the service, fulfill support needs,
            and comply with applicable legal obligations.
          </p>
        </section>

        <section>
          <h2>Security</h2>
          <p>
            Reasonable measures are taken to protect information and reduce unauthorized access, disclosure, or misuse.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            For privacy-related questions, contact <a href="mailto:scrolltop5151@outlook.com">scrolltop5151@outlook.com</a>.
          </p>
          <p>
            Shopify app listing: <a href={appUrl} target="_blank" rel="noreferrer">{appUrl}</a>
          </p>
        </section>

        <div className="legal-actions">
          <Link href="/">Back to home</Link>
          <Link href="/terms">View terms</Link>
        </div>
      </div>
    </main>
  );
}
