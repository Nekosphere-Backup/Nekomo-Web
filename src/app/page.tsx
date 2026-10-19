'use client';

import { useEffect, useState } from 'react';
import { Logo } from '@/components/Logo';

const APP_URL = 'https://github.com/Nekomo-App/Nekomo';
const REDIRECT_SECONDS = 8;

const LINKS = [
  { label: 'Get the Nekomo app', href: APP_URL, primary: true },
  { label: 'Android sources', href: 'https://github.com/Nekomo-App/neko-source' },
  { label: 'Discord community', href: 'https://discord.com/invite/E4Ezmgg7Ka' },
  { label: 'GitHub org', href: 'https://github.com/Nekomo-App' },
];

export default function HomePage() {
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (seconds <= 0) {
      window.location.href = APP_URL;
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <div className="fade-up flex max-w-lg flex-col items-center gap-6">
        <Logo size={48} />

        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          This website has been retired
        </h1>
        <p className="text-sm text-ink-muted sm:text-base">
          Nekomo now lives in the Nekomo app. You&apos;ll be taken to the app automatically in{' '}
          <span className="font-semibold text-rose-light tabular-nums">{seconds}s</span> —
          or pick a link below.
        </p>

        <div className="flex w-full flex-col gap-3 sm:w-auto">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={
                link.primary
                  ? 'rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-rose-mid'
                  : 'rounded-full border border-line bg-card px-6 py-3 text-sm font-medium text-ink-muted transition-colors hover:border-rose hover:text-white'
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
