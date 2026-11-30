import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div>
          <div className="logo logo--inverse" style={{ fontSize: 24 }}>
            Now What
            <span className="logo-q" aria-hidden="true" style={{ width: 26, height: 26, fontSize: 18 }}>
              ?
            </span>
          </div>
          <p className="tagline">Your next step starts here.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/privacy#cookies">Cookies</Link>
          <Link href="/#contact">Contact</Link>
          <span style={{ color: '#c9cedc' }}>© {new Date().getFullYear()} Now What?</span>
        </nav>
      </div>
    </footer>
  );
}
