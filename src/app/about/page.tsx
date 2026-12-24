import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Aangi Shah',
  description: 'Aangi Shah, a Product Designer combining structured technology systems thinking with visual art direction.',
};

export default function AboutPage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="reveal" style={{ maxWidth: '780px' }}>
          <span className="section-label">01 / About</span>
          <h1 className="page-title" style={{ marginBottom: '20px' }}>
            Designer with a technology mindset
          </h1>
          <p style={{ fontSize: '1.125rem', lineHeight: 1.65 }}>
            I&apos;m Aangi Shah, a Product Designer with a background in Information Technology. I turn complex ideas
            into clear digital experiences, combining structured engineering thinking with visual design.
          </p>
        </div>

        <div className="border-line" style={{ margin: 'var(--space-12) 0' }} />

        <span className="section-label reveal">Capabilities</span>
        <h2 className="reveal" style={{ marginBottom: 'var(--space-6)' }}>
          Core disciplines
        </h2>

        <div className="capabilities-grid-layout reveal delay-1" style={{ marginBottom: 'var(--space-12)' }}>
          <div className="capability-card">
            <div className="capability-card-top">
              <h3>Design</h3>
            </div>
            <ul className="capability-block-list">
              <li>UI/UX</li>
              <li>Product design</li>
              <li>Wireframing</li>
              <li>Prototyping</li>
              <li>Design systems</li>
            </ul>
          </div>

          <div className="capability-card accent-purple">
            <div className="capability-card-top">
              <h3>Visual</h3>
            </div>
            <ul className="capability-block-list">
              <li>Brand identity</li>
              <li>Typography</li>
              <li>Layout</li>
              <li>Digital design</li>
              <li>Art direction</li>
            </ul>
          </div>

          <div className="capability-card accent-aqua">
            <div className="capability-card-top">
              <h3>Technology</h3>
            </div>
            <ul className="capability-block-list">
              <li>Frontend awareness</li>
              <li>React</li>
              <li>AI</li>
              <li>Design and development</li>
            </ul>
          </div>
        </div>

        <div className="border-line" style={{ margin: 'var(--space-12) 0' }} />

        <span className="section-label reveal">Studio details</span>
        <div className="details-section-grid reveal delay-1">
          <div className="details-block">
            <h4>Based in</h4>
            <p>Anand, Gujarat, India</p>
          </div>

          <div className="details-block">
            <h4>Currently exploring</h4>
            <p>Product design</p>
            <p>Design systems</p>
            <p>AI and design</p>
            <p>Creative technology</p>
          </div>

          <div className="details-block">
            <h4>Available for</h4>
            <p>Product design</p>
            <p>UI/UX</p>
            <p>Visual design</p>
            <p>Creative opportunities</p>
          </div>
        </div>
      </div>
    </section>
  );
}
