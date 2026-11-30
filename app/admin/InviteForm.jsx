'use client';

import { useActionState } from 'react';
import { inviteMember } from './actions';

export default function InviteForm() {
  const [state, formAction, pending] = useActionState(inviteMember, null);

  return (
    <form action={formAction}>
      <div className="form-grid">
        <div>
          <label htmlFor="full_name" className="field-label">
            Full name
          </label>
          <input id="full_name" name="full_name" className="input" required autoComplete="off" />
        </div>
        <div>
          <label htmlFor="invite_email" className="field-label">
            Email address
          </label>
          <input id="invite_email" name="email" type="email" className="input" required autoComplete="off" />
        </div>
        <div>
          <label htmlFor="role" className="field-label">
            Role
          </label>
          <select id="role" name="role" className="input" defaultValue="member">
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
      {state?.error && <p className="alert alert-error">{state.error}</p>}
      {state?.ok && <p className="alert alert-ok">{state.ok}</p>}
      <button type="submit" className="btn btn-primary" style={{ marginTop: 20 }} disabled={pending}>
        {pending ? 'Sending…' : 'Send invitation'}
      </button>
    </form>
  );
}
