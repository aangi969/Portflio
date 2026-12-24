'use client';

import React, { useState } from 'react';

interface StoryTab {
  id: string;
  index: string;
  label: string;
  title: string;
  body: string;
  meta: string;
}

const STORY_TABS: StoryTab[] = [
  {
    id: 'background',
    index: '01',
    label: 'Background',
    title: 'IT engineering meets product craft',
    body: 'Studying B.Tech in Information Technology at MBIT-CVM University while interning as a UI/UX Designer at Tech Elecon Pvt. Ltd. in Anand.',
    meta: 'Anand, Gujarat · 2023—2026',
  },
  {
    id: 'workflow',
    index: '02',
    label: 'How I work',
    title: 'Design systems that ship cleanly',
    body: 'I structure tokens and components in Figma and translate them directly into React, reducing handoff ambiguity between design and engineering.',
    meta: 'Figma · React · Design systems',
  },
  {
    id: 'beyond',
    index: '03',
    label: 'Beyond screens',
    title: 'Hackathons, typography, and AI UX',
    body: 'Recognized at Tic-Tech-Toe ’25 (IEEE SB DAIICT) with Team Techsashtra, exploring Swiss layout grids, brand marks, and prompt interfaces.',
    meta: 'Brand identity · AI interfaces',
  },
];

export default function InteractiveIntroTabs() {
  const [activeId, setActiveId] = useState<string>('background');
  const activeTab = STORY_TABS.find((t) => t.id === activeId) || STORY_TABS[0];

  return (
    <div className="intro-story-module">
      <div className="intro-tab-row" role="tablist" aria-label="Introduction notes">
        {STORY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === activeId}
            className={`intro-tab-btn ${tab.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(tab.id)}
          >
            <span className="intro-tab-num">{tab.index}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="intro-story-card" role="tabpanel">
        <div className="intro-story-header">
          <h3>{activeTab.title}</h3>
          <span className="intro-story-meta">{activeTab.meta}</span>
        </div>
        <p>{activeTab.body}</p>
      </div>
    </div>
  );
}
