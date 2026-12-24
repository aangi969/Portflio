'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import { PORTFOLIO_PROJECTS } from '@/data/projects';

interface SitemapNode {
  id: string;
  name: string;
  note: string;
  type: string;
  why: string;
  how?: string;
  solution?: string;
  screens?: string[];
  checklist: string[];
  goal?: boolean;
  slug?: string;
}

const FIGMA_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.id !== 'arunika');

const ROOT_PAGES: SitemapNode[] = [
  {
    id: 'home',
    name: 'Home',
    note: '/',
    type: 'Page',
    why: 'Say who you are and what you do in five seconds.',
    checklist: [
      'Headline and short intro',
      '3 featured projects (Scholarflex, VezGo, Product system)',
      'Button: Book a call',
    ],
  },
  {
    id: 'work',
    name: 'Work',
    note: '/work',
    type: 'Page',
    why: 'A grid of your 7 projects, strongest first. Each card opens a case study.',
    checklist: [
      'Thumbnail from Figma for each project',
      'One-line result under each title',
      'Filter: Web, Mobile, Branding',
    ],
  },
  {
    id: 'about',
    name: 'About',
    note: '/about',
    type: 'Page',
    why: 'Build trust: your story, tools and way of working.',
    checklist: ['Short story', 'Tools (Figma, React, AI)', 'Resume link'],
  },
  {
    id: 'contact',
    name: 'Contact / Book',
    note: '/contact',
    goal: true,
    type: 'Page',
    why: 'The goal of the site. Make booking effortless.',
    checklist: [
      'Booking calendar or button',
      'Short form',
      'Email in plain text',
      'Expected reply time',
    ],
  },
];

const PROJECT_NODES: SitemapNode[] = FIGMA_PROJECTS.map((p) => ({
  id: p.id,
  name: p.name,
  note: p.note,
  type: p.type,
  why: p.why,
  how: p.how,
  solution: p.solution,
  screens: p.screens,
  slug: p.slug,
  checklist: [
    'Your role and timeline',
    'One real result or number',
    'Final screenshots exported from Figma',
    'Link to the Figma prototype',
  ],
}));

const ALL_NODES: SitemapNode[] = [...ROOT_PAGES, ...PROJECT_NODES];

export default function PortfolioStructureExplorer() {
  const [currentId, setCurrentId] = useState<string>('scholarflex');
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const current = ALL_NODES.find((n) => n.id === currentId) || ALL_NODES[0];

  const { totalItems, doneItems, pct } = useMemo(() => {
    let total = 0;
    let done = 0;
    ALL_NODES.forEach((node) => {
      node.checklist.forEach((_, i) => {
        total += 1;
        if (checkedMap[`${node.id}-${i}`]) done += 1;
      });
    });
    return {
      totalItems: total,
      doneItems: done,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  }, [checkedMap]);

  return (
    <div className="sitemap-explorer">
      <div className="sitemap-grid">
        {/* Left: Interactive Sitemap Tree */}
        <section className="sitemap-panel">
          <h3 style={{ marginBottom: '12px' }}>Sitemap</h3>

          <div className="sitemap-tree">
            <button
              type="button"
              className="sitemap-node"
              aria-pressed={currentId === 'home'}
              onClick={() => setCurrentId('home')}
            >
              Home
              <small>/</small>
            </button>

            <div className="sitemap-branch">
              <button
                type="button"
                className="sitemap-node"
                aria-pressed={currentId === 'work'}
                onClick={() => setCurrentId('work')}
              >
                Work
                <small>/work</small>
              </button>

              <div className="sitemap-branch">
                {PROJECT_NODES.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    className="sitemap-node"
                    aria-pressed={currentId === proj.id}
                    onClick={() => setCurrentId(proj.id)}
                  >
                    {proj.name}
                    <small>{proj.note}</small>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="sitemap-node"
                aria-pressed={currentId === 'about'}
                onClick={() => setCurrentId('about')}
              >
                About
                <small>/about</small>
              </button>

              <button
                type="button"
                className="sitemap-node goal"
                aria-pressed={currentId === 'contact'}
                onClick={() => setCurrentId('contact')}
              >
                Contact / Book
                <small>/contact</small>
              </button>
            </div>
          </div>

          <p className="sitemap-legend">
            Every project follows one template: Why, How, Solution. Outlined page = main goal.
          </p>
          <div className="sitemap-bar">
            <i style={{ width: `${pct}%` }} />
          </div>
          <div className="sitemap-legend tabular" style={{ marginTop: 0 }}>
            {doneItems} of {totalItems} items ready
          </div>
        </section>

        {/* Right: Case Study / Page Inspector */}
        <section className="sitemap-panel" aria-live="polite">
          <div className="sitemap-detail-head">
            <div>
              <h2 style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {current.name}
                <span className="tag-pill">{current.type}</span>
              </h2>
            </div>
            {current.slug && (
              <Link href={`/work/${current.slug}`} className="btn-text-link">
                Open case study
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
            )}
          </div>

          {current.solution ? (
            <>
              <div className="sitemap-cols">
                <div className="sitemap-cs">
                  <h4>Why</h4>
                  <p>{current.why}</p>
                </div>
                <div className="sitemap-cs">
                  <h4>How</h4>
                  <p>{current.how}</p>
                </div>
                <div className="sitemap-cs">
                  <h4>Solution</h4>
                  <p>{current.solution}</p>
                </div>
              </div>

              <h4 className="sitemap-subhead">Screens in Figma</h4>
              <div className="project-tag-list" style={{ marginBottom: '16px' }}>
                {current.screens?.map((screen) => (
                  <span key={screen} className="tag-pill">
                    {screen}
                  </span>
                ))}
              </div>

              <p className="sitemap-note">
                Draft written from your Figma screen names. Edit the problem, your role and any results so they reflect
                what shipped.
              </p>
              <h4 className="sitemap-subhead">Add before publishing</h4>
            </>
          ) : (
            <p style={{ margin: '12px 0 16px' }}>{current.why}</p>
          )}

          <ul className="sitemap-check">
            {current.checklist.map((item, idx) => {
              const key = `${current.id}-${idx}`;
              return (
                <li key={key}>
                  <label>
                    <input
                      type="checkbox"
                      checked={Boolean(checkedMap[key])}
                      onChange={(e) =>
                        setCheckedMap((prev) => ({
                          ...prev,
                          [key]: e.target.checked,
                        }))
                      }
                    />
                    <span>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
