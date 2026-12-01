import Link from 'next/link';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="container hero">
          <div className="hero-text">
            <p className="eyebrow">For university leavers</p>
            <h1>
              Finished your degree? Let&apos;s work out <span className="accent">what&apos;s next.</span>
            </h1>
            <p className="lead">
              Now What? turns &ldquo;I&apos;ve graduated&rdquo; into a clear plan. Tell us about your
              degree and ambitions, then work through practical steps, with your progress tracked
              every step of the way.
            </p>
            <div className="actions">
              <Link href="/signin" className="btn btn-primary" style={{ minHeight: 56, fontSize: 17 }}>
                Sign in to your plan
              </Link>
              <Link href="#how" className="btn btn-outline" style={{ minHeight: 56, fontSize: 17 }}>
                How it works
              </Link>
            </div>
          </div>
          <div className="hero-card-wrap" aria-hidden="true">
            <div className="hero-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: 18 }}>Your plan</strong>
                <span className="pill" style={{ background: 'var(--coral-tint)' }}>
                  2 due this week
                </span>
              </div>
              <div className="bar">
                <div style={{ width: '60%' }} />
              </div>
              <div className="mini-task">
                <span className="mini-box done" />
                <span className="done-text">Complete welcome questionnaire</span>
              </div>
              <div className="mini-task">
                <span className="mini-box done" />
                <span className="done-text">Upload your CV</span>
              </div>
              <div className="mini-task">
                <span className="mini-box" />
                <span>Shortlist five employers</span>
              </div>
              <div className="mini-task">
                <span className="mini-box" />
                <span>Book a mock interview</span>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="section-white">
          <div className="container section">
            <h2>How it works</h2>
            <p className="sub">Three steps, at your own pace. You can save and come back at any time.</p>
            <div className="steps">
              <div className="step">
                <div className="step-num">1</div>
                <h3>Tell us about you</h3>
                <p>
                  A short welcome questionnaire about your degree, the careers you&apos;re interested
                  in and where you&apos;d like to work.
                </p>
              </div>
              <div className="step">
                <div className="step-num">2</div>
                <h3>Get your plan</h3>
                <p>
                  We set you task lists matched to your goals, from polishing your CV to preparing for
                  assessment centres.
                </p>
              </div>
              <div className="step">
                <div className="step-num">3</div>
                <h3>Track your progress</h3>
                <p>
                  Tick tasks off, add updates and get reminders before deadlines, so you always know
                  your next step.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="who" className="container section split">
          <div>
            <h2>Who it&apos;s for</h2>
            <p className="sub">
              Recent graduates and final-year students who want a structured route into their first
              graduate role, whether they know exactly what they want or haven&apos;t decided yet.
            </p>
          </div>
          <div className="invite-box">
            <h3>Membership is by invitation</h3>
            <p>
              If you&apos;ve been invited, you&apos;ll have an email from us with a sign-in link. No
              passwords to remember: we&apos;ll send you a fresh link whenever you need one.
            </p>
            <Link href="/signin" className="btn btn-coral">
              Sign in
            </Link>
          </div>
        </section>

        <section id="contact" className="section-white">
          <div className="container section" style={{ paddingTop: 72, paddingBottom: 72 }}>
            <h2>Get in touch</h2>
            <p className="sub">
              Questions about Now What? Email <a href="mailto:hello@now-what.co.uk" style={{ fontWeight: 700 }}>hello@now-what.co.uk</a> and we&apos;ll get back
              to you.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
