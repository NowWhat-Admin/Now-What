import Link from 'next/link';
import Logo from './Logo';

// Top bar for signed-in pages. `current` is 'dashboard' or 'admin'.
export default function MemberHeader({ current, isAdmin }) {
  return (
    <header className="member-header">
      <div className="container header-row" style={{ paddingTop: 16, paddingBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Logo href="/dashboard" inverse label="Now What? dashboard" />
          {current === 'admin' && <span className="badge-admin">ADMIN</span>}
        </div>
        <nav className="member-nav" aria-label="Members">
          <Link href="/dashboard" aria-current={current === 'dashboard' ? 'page' : undefined}>
            Dashboard
          </Link>
          {isAdmin && (
            <Link href="/admin" aria-current={current === 'admin' ? 'page' : undefined}>
              Admin
            </Link>
          )}
          <form action="/auth/signout" method="post" style={{ margin: 0 }}>
            <button type="submit" className="muted">
              Sign out
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
