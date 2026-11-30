import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export const metadata = { title: 'Privacy policy – Now What?' };

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section prose">
        <h1 className="page-title">Privacy policy</h1>
        <p className="muted-text">
          [Placeholder. The full privacy notice will explain what we collect, why, who we share it
          with, how long we keep it and your rights under UK GDPR.]
        </p>
        <h2 id="cookies" style={{ fontSize: 28, marginTop: 40 }}>
          Cookies
        </h2>
        <p>
          We only use the essential cookies needed to keep you signed in. We don&apos;t use
          advertising or tracking cookies.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
