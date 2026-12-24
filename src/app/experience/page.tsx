import type { Metadata } from 'next';
import ExperienceTimeline from '@/components/ExperienceTimeline';

export const metadata: Metadata = {
  title: 'Experience — Aangi Shah',
  description: 'Professional experience and academic milestones of Product Designer Aangi Shah.',
};

export default function ExperiencePage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="page-header reveal" style={{ marginBottom: 'var(--space-10)' }}>
          <span className="section-label">02 / Background</span>
          <h1 className="page-title">Experience and milestones</h1>
          <p className="page-intro">
            An overview of internships, academic background, and technical programs. Select any row to read details.
          </p>
        </div>

        <ExperienceTimeline />
      </div>
    </section>
  );
}
