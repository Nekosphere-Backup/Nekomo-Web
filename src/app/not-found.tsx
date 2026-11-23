import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-rose">404</p>
      <h1 className="font-display text-2xl font-bold">Page not found</h1>
      <p className="text-sm text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold shadow-glow-sm"
      >
        Back home
      </Link>
    </div>
  );
}
