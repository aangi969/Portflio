import type { Metadata } from 'next';
import VisualArchiveGrid from '@/components/VisualArchiveGrid';

export const metadata: Metadata = {
  title: 'Visual design archive — Aangi Shah',
  description: 'A curated archive of graphic design, posters, branding identity, and interface explorations by Aangi Shah.',
};

export default function VisualDesignPage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="page-header reveal" style={{ marginBottom: 'var(--space-10)' }}>
          <span className="section-label">03 / Creative archive</span>
          <h1 className="page-title">Visual design</h1>
          <p className="page-intro">
            Graphic design, brand identity, and typographic interface experiments. Select any piece to inspect it.
          </p>
        </div>

        <VisualArchiveGrid />
      </div>
    </section>
  );
}
