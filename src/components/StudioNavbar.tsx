'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { href: '/work', label: 'Work', shortcut: 'W' },
  { href: '/about', label: 'About', shortcut: 'A' },
  { href: '/experience', label: 'Experience', shortcut: 'E' },
  { href: '/visual-design', label: 'Visual Design', shortcut: 'V' },
];

export default function StudioNavbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header className="studio-header">
      <div className="nav-container">
        <Link href="/" className="logo" title="Home (Press H)">
          <span className="logo-mark" />
          Aangi Shah
        </Link>

        <ul className="nav-links-center">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={isActive(item.href) ? 'active' : ''}
                title={`${item.label} (Press ${item.shortcut})`}
              >
                {item.label}
                <span className="nav-keycap">{item.shortcut}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-right-container">
          <span className="nav-status-text">
            <span className="nav-status-dot" />
            Available for work
          </span>
          <Link href="/contact" className="nav-right-cta" title="Contact (Press C)">
            Let&apos;s talk
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
        </button>
      </div>

      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`}>
        <ul className="mobile-overlay-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={isActive(item.href) ? 'active' : ''}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>
              Contact
            </Link>
          </li>
        </ul>
        <Link href="/contact" className="mobile-overlay-cta">
          Let&apos;s talk
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </header>
  );
}
