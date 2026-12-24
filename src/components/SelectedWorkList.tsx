'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS, type ProjectCategory } from '@/data/projects';
import PortfolioStructureExplorer from './PortfolioStructureExplorer';
import { ProjectThumbnail } from './ProjectThumbnails';

interface SelectedWorkListProps {
  featuredOnly?: boolean;
}

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Web', 'Mobile', 'Branding'];

export default function SelectedWorkList({ featuredOnly = false }: SelectedWorkListProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'sitemap'>('grid');

  const projects = featuredOnly
    ? PORTFOLIO_PROJECTS.filter((p) => p.featured)
    : filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      {!featuredOnly && (
        <div className="work-toolbar reveal delay-1">
          <div className="archive-filters" style={{ marginBottom: 0 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${filter === cat && viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => {
                  setViewMode('grid');
                  setFilter(cat);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="work-view-switch" role="tablist" aria-label="Work view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'grid'}
              className={`filter-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Case studies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'sitemap'}
              className={`filter-btn ${viewMode === 'sitemap' ? 'active' : ''}`}
              onClick={() => setViewMode('sitemap')}
            >
              Structure and sitemap
            </button>
          </div>
        </div>
      )}

      {!featuredOnly && viewMode === 'sitemap' ? (
        <PortfolioStructureExplorer />
      ) : (
        <div className="project-showcase-list">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className={`project-card-editorial ${idx % 2 === 1 ? 'reverse' : ''} reveal`}
            >
              {idx % 2 === 0 ? (
                <>
                  <div
                    className="project-visual-wrapper"
                    onClick={() => router.push(`/work/${project.slug}`)}
                  >
                    <ProjectThumbnail slug={project.slug} />
                  </div>
                  <div className="project-info-wrapper">
                    <div className="project-meta-top">
                      <span className="project-num-label">
                        {project.index} / {project.note}
                      </span>
                      <span className="project-year-label">{project.category}</span>
                    </div>
                    <h3 className="project-title">{project.name}</h3>
                    <p className="project-desc">{project.solution}</p>
                    <div className="project-tag-list">
                      <span className="tag-pill">{project.type}</span>
                      {project.screens.slice(0, 2).map((s) => (
                        <span key={s} className="tag-pill">
                          {s}
                        </span>
                      ))}
                    </div>
                    <Link href={`/work/${project.slug}`} className="project-link-cta">
                      View case study
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <div className="project-info-wrapper">
                    <div className="project-meta-top">
                      <span className="project-num-label">
                        {project.index} / {project.note}
                      </span>
                      <span className="project-year-label">{project.category}</span>
                    </div>
                    <h3 className="project-title">{project.name}</h3>
                    <p className="project-desc">{project.solution}</p>
                    <div className="project-tag-list">
                      <span className="tag-pill">{project.type}</span>
                      {project.screens.slice(0, 2).map((s) => (
                        <span key={s} className="tag-pill">
                          {s}
                        </span>
                      ))}
                    </div>
                    <Link href={`/work/${project.slug}`} className="project-link-cta">
                      View case study
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </Link>
                  </div>
                  <div
                    className="project-visual-wrapper"
                    onClick={() => router.push(`/work/${project.slug}`)}
                  >
                    <ProjectThumbnail slug={project.slug} />
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
