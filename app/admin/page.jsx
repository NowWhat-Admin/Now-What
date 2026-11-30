import MemberHeader from '../components/MemberHeader';
import InviteForm from './InviteForm';
import { requireAdmin } from '@/lib/auth';

export const metadata = { title: 'Admin – Now What?' };

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default async function AdminPage() {
  const { supabase } = await requireAdmin();

  const { data: members, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, is_active, questionnaire_submitted_at, created_at')
    .order('created_at', { ascending: false });

  const list = members || [];
  const memberCount = list.filter((m) => m.role === 'member').length;
  const awaiting = list.filter((m) => m.role === 'member' && !m.questionnaire_submitted_at).length;

  return (
    <>
      <MemberHeader current="admin" isAdmin />
      <main className="container page">
        <h1 className="page-title">Members overview</h1>

        <div className="stats">
          <div className="stat">
            <div className="stat-label">Members</div>
            <div className="stat-value">{memberCount}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Questionnaire not submitted</div>
            <div className="stat-value">{awaiting}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Admins</div>
            <div className="stat-value">{list.length - memberCount}</div>
          </div>
        </div>

        <section className="card" aria-labelledby="invite">
          <h2 id="invite">Invite a new member</h2>
          <p className="muted-text" style={{ marginBottom: 0 }}>
            They&apos;ll get an email with a link to sign in for the first time.
          </p>
          <InviteForm />
        </section>

        <section className="card" style={{ paddingLeft: 0, paddingRight: 0 }} aria-labelledby="people">
          <h2 id="people" style={{ padding: '0 32px' }}>
            Everyone
          </h2>
          {error && (
            <p className="alert alert-error" style={{ margin: '16px 32px 0' }}>
              Couldn&apos;t load members: {error.message}
            </p>
          )}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Questionnaire</th>
                  <th>Invited</th>
                </tr>
              </thead>
              <tbody>
                {list.map((m) => (
                  <tr key={m.id}>
                    <td style={{ fontWeight: 700 }}>{m.full_name || '—'}</td>
                    <td>{m.email}</td>
                    <td>
                      <span className={m.role === 'admin' ? 'pill pill-navy' : 'pill'}>
                        {m.role === 'admin' ? 'Admin' : 'Member'}
                      </span>
                    </td>
                    <td>
                      {m.role === 'admin' ? (
                        <span className="muted-text">n/a</span>
                      ) : m.questionnaire_submitted_at ? (
                        <span className="pill pill-green">Submitted</span>
                      ) : (
                        <span className="pill pill-coral">Not submitted</span>
                      )}
                    </td>
                    <td className="muted-text">{dateFormat.format(new Date(m.created_at))}</td>
                  </tr>
                ))}
                {list.length === 0 && !error && (
                  <tr>
                    <td colSpan={5} className="muted-text">
                      No one yet. Invite your first member above.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
