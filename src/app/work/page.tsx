import type { Metadata } from 'next';
import SelectedWorkList from '@/components/SelectedWorkList';

export const metadata: Metadata = {
  title: 'Work — Aangi Shah',
  description:
    'Explore web, mobile, and branding case studies by Aangi Shah including Scholarflex, VezGo, Product system, VezGo Admin, Exotic360, and ExoStock.',
};

export default function WorkPage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="page-header reveal" style={{ marginBottom: 'var(--space-8)' }}>
          <span className="section-label">01 / Selected work</span>
          <h1 className="page-title">Work and case studies</h1>
          <p className="page-intro">
            Web apps, mobile product flows, and brand identity systems. Filter by discipline or inspect the full
            sitemap and readiness structure.
          </p>
        </div>

        <SelectedWorkList />
      </div>
    </section>
  );
}
