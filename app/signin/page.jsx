import Link from 'next/link';
import Logo from '../components/Logo';
import SignInForm from './SignInForm';

export const metadata = { title: 'Sign in – Now What?' };

export default async function SignInPage({ searchParams }) {
  const params = await searchParams;
  const linkError = params?.error === 'link';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container header-row">
          <Logo />
          <Link href="/" style={{ fontWeight: 600 }}>
            Back to home
          </Link>
        </div>
      </header>
      <main className="signin-wrap">
        <SignInForm linkError={linkError} />
      </main>
    </div>
  );
}
