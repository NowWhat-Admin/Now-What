import MemberHeader from '../components/MemberHeader';
import { requireMember } from '@/lib/auth';

export const metadata = { title: 'Dashboard – Now What?' };

function greeting() {
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Europe/London' }).format(new Date())
  );
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default async function DashboardPage() {
  const { profile } = await requireMember();
  const firstName = (profile.full_name || '').split(' ')[0];
  const isAdmin = profile.role === 'admin';

  return (
    <>
      <MemberHeader current="dashboard" isAdmin={isAdmin} />
      <main className="container page">
        <div>
          <h1 className="page-title">
            {greeting()}
            {firstName ? `, ${firstName}` : ''}
          </h1>
          <p className="muted-text" style={{ fontSize: 17, marginTop: 8 }}>
            Here&apos;s what needs your attention.
          </p>
        </div>

        <section className="card card-highlight" aria-labelledby="outstanding">
          <h2 id="outstanding">Outstanding tasks</h2>
          <p className="muted-text" style={{ marginBottom: 0 }}>
            Nothing here yet. Your outstanding tasks and due dates will appear here once task lists are
            added in the next phase.
          </p>
        </section>

        <section className="card" aria-labelledby="forms">
          <h2 id="forms">Your forms</h2>
          <p className="muted-text" style={{ marginBottom: 0 }}>
            Welcome questionnaire:{' '}
            {profile.questionnaire_submitted_at ? (
              <span className="pill pill-green">Submitted</span>
            ) : (
              <span className="pill pill-coral">Coming soon</span>
            )}
          </p>
        </section>

        {isAdmin && (
          <section className="card" aria-labelledby="admin-note">
            <h2 id="admin-note">You&apos;re an admin</h2>
            <p className="muted-text">Invite members and see everyone&apos;s progress in the admin area.</p>
            <a href="/admin" className="btn btn-primary">
              Go to admin
            </a>
          </section>
        )}
      </main>
    </>
  );
}
