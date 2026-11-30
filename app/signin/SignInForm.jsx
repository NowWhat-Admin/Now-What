'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

export default function SignInForm({ linkError }) {
  const router = useRouter();
  const [method, setMethod] = useState('email');
  const [step, setStep] = useState('enter');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(
    linkError ? 'That sign-in link has expired or has already been used. Request a new one below.' : ''
  );

  async function sendLink(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const supabase = createClient();
    const { error: sendError } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        // Invitation only: never create a new account from the sign-in page.
        shouldCreateUser: false,
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });
    setBusy(false);
    if (sendError && sendError.status === 429) {
      setError('Too many attempts. Please wait a minute and try again.');
      return;
    }
    // For privacy we show the same message whether or not the email has an account.
    setStep('sent');
  }

  async function verifyCode(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const supabase = createClient();
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: code.trim(),
      type: 'email',
    });
    setBusy(false);
    if (verifyError) {
      setError('That code didn’t work. Check it and try again, or request a new one.');
      return;
    }
    router.push('/dashboard');
    router.refresh();
  }

  if (step === 'sent') {
    return (
      <div className="signin-card">
        <h1>Check your email</h1>
        <p className="muted-text" style={{ lineHeight: 1.5 }}>
          If <strong>{email}</strong> has an invitation, we&apos;ve sent it a sign-in link. Click the
          link, or type the 6-digit code from the email below.
        </p>
        <form onSubmit={verifyCode}>
          <label htmlFor="code" className="field-label">
            6-digit code
          </label>
          <input
            id="code"
            className="input code-input"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          />
          {error && <p className="alert alert-error">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={busy}>
            {busy ? 'Checking…' : 'Sign in'}
          </button>
        </form>
        <p className="muted-text" style={{ fontSize: 14, marginTop: 16 }}>
          Expires in 1 hour.{' '}
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setStep('enter');
              setCode('');
              setError('');
            }}
          >
            Use a different email
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="signin-card">
      <h1>Sign in</h1>
      <p className="muted-text" style={{ lineHeight: 1.5 }}>
        No password needed. We&apos;ll send you a one-time link.
      </p>
      <div className="tabs" role="group" aria-label="How should we send it?">
        <button type="button" className="tab" aria-pressed={method === 'email'} onClick={() => setMethod('email')}>
          Email me a link
        </button>
        <button type="button" className="tab" aria-pressed={method === 'text'} onClick={() => setMethod('text')}>
          Text me a code
        </button>
      </div>

      {method === 'text' ? (
        <p className="alert alert-ok">Sign-in by text message is coming soon. Please use email for now.</p>
      ) : (
        <form onSubmit={sendLink}>
          <label htmlFor="email" className="field-label">
            Email address
          </label>
          <input
            id="email"
            type="email"
            className="input"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && <p className="alert alert-error">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 20 }} disabled={busy}>
            {busy ? 'Sending…' : 'Email me a sign-in link'}
          </button>
        </form>
      )}

      <p className="muted-text" style={{ fontSize: 14, marginTop: 18, lineHeight: 1.5 }}>
        Only invited members can sign in. Not received an invitation? <Link href="/#contact">Contact us</Link>.
      </p>
    </div>
  );
}
