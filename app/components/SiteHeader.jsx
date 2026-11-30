import Link from 'next/link';
import Logo from './Logo';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <Logo />
        <nav className="nav" aria-label="Main">
          <Link href="/#how">How it works</Link>
          <Link href="/#who">Who it&apos;s for</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/signin" className="btn btn-primary">
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
