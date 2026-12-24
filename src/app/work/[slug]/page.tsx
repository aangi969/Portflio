import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectThumbnail } from '@/components/ProjectThumbnails';
import { PORTFOLIO_PROJECTS, getProjectBySlug } from '@/data/projects';

const DYNAMIC_SLUGS = PORTFOLIO_PROJECTS.filter(
  (p) => p.slug !== 'scholarflex' && p.slug !== 'arunika'
).map((p) => p.slug);

export function generateStaticParams() {
  return DYNAMIC_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Case study — Aangi Shah' };
  }
  return {
    title: `${project.name} case study — Aangi Shah`,
    description: project.solution,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <>
      <section className="case-hero">
        <div className="container">
          <Link href="/work" className="btn-text-link" style={{ marginBottom: '16px' }}>
            <ArrowLeft size={16} strokeWidth={1.5} />
            All work
          </Link>
          <span className="section-label reveal">
            {project.index} / {project.category}
          </span>
          <h1 className="page-title reveal">{project.name}</h1>
          <p className="page-intro reveal">{project.solution}</p>

          <div className="case-hero-meta reveal delay-1">
            <div className="case-meta-block">
              <h5>Project type</h5>
              <p>{project.type}</p>
            </div>
            <div className="case-meta-block">
              <h5>Category</h5>
              <p>{project.category}</p>
            </div>
            <div className="case-meta-block">
              <h5>Role</h5>
              <p>UI/UX and Product Designer</p>
            </div>
            <div className="case-meta-block">
              <h5>Tools</h5>
              <p>Figma</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container reveal" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-8)' }}>
        <div className="case-full-image" style={{ aspectRatio: '16 / 9' }}>
          <ProjectThumbnail slug={project.slug} />
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">01</div>
          <div className="case-main-content">
            <span className="section-label">Problem</span>
            <h3>Why</h3>
            <p>{project.why}</p>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">02</div>
          <div className="case-main-content">
            <span className="section-label">Process</span>
            <h3>How</h3>
            <p>{project.how}</p>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">03</div>
          <div className="case-main-content">
            <span className="section-label">Outcome</span>
            <h3>Solution</h3>
            <p>{project.solution}</p>
            <div className="project-tag-list" style={{ marginTop: '16px' }}>
              {project.screens.map((screen) => (
                <span key={screen} className="tag-pill">
                  {screen}
                </span>
              ))}
            </div>
          </div>
        </div>

        <Link href={`/work/${nextProject.slug}`} className="case-next-card reveal" style={{ marginTop: 'var(--space-12)' }}>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--text-on-dark-muted)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Next case study
            </span>
            <h3 style={{ color: 'var(--text-on-dark)', fontSize: '24px' }}>
              {nextProject.name} — {nextProject.note}
            </h3>
          </div>
          <ArrowUpRight size={20} strokeWidth={1.5} color="var(--pantone-aqua-splash)" />
        </Link>
      </section>
    </>
  );
}
