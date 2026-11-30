# Supabase email templates

Paste these into **Supabase → Authentication → Emails → Templates**. They make the
sign-in links work on any device, and include a 6-digit code as a fallback.

## Invite user

Subject: `You're invited to Now What?`

```html
<h2>Welcome to Now What?</h2>
<p>You've been invited to join Now What? Click below to sign in for the first time. No password needed.</p>
<p><a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=invite">Accept your invitation</a></p>
<p>This link expires in 24 hours. If you weren't expecting this email, you can ignore it.</p>
```

## Magic link

Subject: `Your Now What? sign-in link`

```html
<h2>Sign in to Now What?</h2>
<p><a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email">Sign in</a></p>
<p>Or enter this code on the sign-in page: <strong>{{ .Token }}</strong></p>
<p>The link and code expire in 1 hour and work once. If you didn't ask to sign in, you can ignore this email.</p>
```
