'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const SHORTCUTS: Record<string, string> = {
  h: '/',
  w: '/work',
  a: '/about',
  e: '/experience',
  v: '/visual-design',
  c: '/contact',
};

export default function KeyboardNav() {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const route = SHORTCUTS[e.key.toLowerCase()];
      if (route) {
        router.push(route);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [router]);

  return null;
}
