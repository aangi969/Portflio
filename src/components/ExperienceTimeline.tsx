'use client';

import { Plus } from 'lucide-react';
import React, { useState } from 'react';

interface ExperienceItem {
  year: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  bullets: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    year: '2026',
    company: 'Tech Elecon Pvt. Ltd.',
    role: 'UI/UX Design Intern',
    location: 'Anand, Gujarat, India',
    summary:
      'Designed interactive dashboard concepts and interface prototypes, aligning layout spacing with visual hierarchy guidelines and technical constraints.',
    bullets: [
      'Configured and maintained structured UI component libraries and styling guides inside Figma.',
      'Collaborated closely with engineering teams using Figma Inspect, translating visual assets into React variables.',
      'Participated in design reviews, testing layout responsive behavior across screen viewports.',
    ],
  },
  {
    year: '2023—26',
    company: 'MBIT-CVM University',
    role: 'B.Tech in Information Technology',
    location: 'New Vallabh Vidyanagar, Gujarat, India',
    summary:
      'Studying database architecture, human-computer models, software patterns, and interface programming structures.',
    bullets: [
      'Leveraged coding knowledge directly in styling layouts, grid frameworks, and structural interface maps.',
      'Maintained an active focus on design systems, bridging the gap between designers and developers.',
      'Participated in technology projects, hackathons, and design learning activities.',
    ],
  },
  {
    year: '2025',
    company: "Tic-Tech-Toe '25 Hackathon",
    role: 'IEEE SB Hackathon',
    location: 'IEEE SB DAIICT, Gandhinagar',
    summary:
      'Participated in a hackathon as part of Team Techsashtra, designing solutions for collaborative digital challenges.',
    bullets: [
      'Mapped high-fidelity user flows and interactive mockup layouts within 36 hours.',
      'Earned formal Certificate of Appreciation for UI refinement and structural presentation.',
    ],
  },
  {
    year: '2024',
    company: 'AI & Cloud Computing',
    role: 'Edunet / IBM Cloud & AI',
    location: 'Completed virtually',
    summary:
      'Completed a 4-week structured training program focusing on cloud tools, artificial intelligence algorithms, and data structures.',
    bullets: [
      'Built cloud-hosted demonstration projects integrating artificial intelligence models.',
      'Designed system structure flowcharts to explain complex tech models to stakeholders.',
    ],
  },
  {
    year: '2024',
    company: 'Data Analytics Virtual Program',
    role: 'Accenture / Forage',
    location: 'Completed virtually',
    summary:
      'Completed a simulation program focused on translating database statistics into design and user experience insights.',
    bullets: [
      'Analyzed dataset records to extract key user patterns and dashboard requirements.',
      'Created visualization slides and templates emphasizing clarity and structure.',
    ],
  },
];

export default function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="editorial-experience-list reveal delay-1">
      {EXPERIENCES.map((exp, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div
            key={exp.company}
            className={`experience-row ${isActive ? 'active' : ''}`}
            onClick={() => setActiveIndex(isActive ? null : idx)}
          >
            <div className="experience-row-header">
              <span className="exp-year">{exp.year}</span>
              <span className="exp-company">{exp.company}</span>
              <span className="exp-role">{exp.role}</span>
              <span className="exp-toggle-icon" aria-hidden="true">
                <Plus size={16} strokeWidth={1.5} />
              </span>
            </div>
            <div className="experience-row-details">
              <p style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{exp.location}</p>
              <p>{exp.summary}</p>
              <ul className="experience-contribution-list">
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
