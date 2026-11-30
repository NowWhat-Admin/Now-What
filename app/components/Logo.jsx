import Link from 'next/link';

export default function Logo({ href = '/', inverse = false, label = 'Now What? home' }) {
  return (
    <Link href={href} aria-label={label} className={inverse ? 'logo logo--inverse' : 'logo'}>
      Now What
      <span className="logo-q" aria-hidden="true">
        ?
      </span>
    </Link>
  );
}
