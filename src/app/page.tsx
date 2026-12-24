import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import AvatarVideoScrubber from '@/components/AvatarVideoScrubber';
import CopyEmailButton from '@/components/CopyEmailButton';
import InteractiveIntroTabs from '@/components/InteractiveIntroTabs';
import PromptLab from '@/components/PromptLab';
import SelectedWorkList from '@/components/SelectedWorkList';

export default function HomePage() {
  return (
    <>
      {/* FULL-BLEED DIRECT HERO WITH CURSOR-TRACKING 360° VIDEO AVATAR */}
      <section className="hero-section">
        <div className="container hero-centered-layout">
          <span className="hero-meta-line reveal">
            Aangi Shah · Product Designer · Anand, Gujarat
          </span>

          <h1 className="hero-centered-title reveal">
            Product interfaces, design systems, and brand identities built with IT clarity
          </h1>

          {/* Avatar video rendered directly on the hero canvas without a card box */}
          <div className="reveal delay-1" style={{ width: '100%' }}>
            <AvatarVideoScrubber />
          </div>

          <p className="hero-sub-text reveal delay-1">
            I combine Information Technology training with UI/UX architecture and visual communication to turn complex
            workflows into clear digital products.
          </p>

          <div className="hero-cta-group reveal delay-2">
            <a href="#selected-work" className="btn-primary-cta">
              Selected work
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <Link href="/about" className="btn-secondary-cta">
              About
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="reveal delay-2" style={{ width: '100%', maxWidth: '680px' }}>
            <InteractiveIntroTabs />
          </div>
        </div>
      </section>

      {/* DISCIPLINE STRIP */}
      <div className="discipline-strip">
        <div className="container discipline-track">
          <span className="discipline-item">Product and UI/UX design</span>
          <span className="discipline-item">Design systems</span>
          <span className="discipline-item">Brand identity</span>
          <span className="discipline-item">Editorial typography</span>
          <span className="discipline-item">React and frontend handoff</span>
        </div>
      </div>

      {/* 01 / SELECTED WORK */}
      <section id="selected-work" className="container">
        <div className="section-header-row reveal">
          <div>
            <span className="section-label">01 / Selected work</span>
            <h2>Selected projects</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
            <p>
              Featured case studies across student platforms, rider mobile flows, and role-based product systems.
            </p>
            <Link href="/work" className="btn-text-link">
              View all projects and sitemap
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <SelectedWorkList featuredOnly />
      </section>

      <section className="border-line" />

      {/* 02 / COMPONENT LAB */}
      <section className="container">
        <div className="playground-grid reveal">
          <div className="playground-info">
            <span className="section-label">02 / Component lab</span>
            <h2>AI prompt input component</h2>
            <p>
              An interactive demonstration of a modular prompt container designed for AI products, with auto-growing
              text behavior, attachment states, and keyboard submission.
            </p>
            <div className="playground-features">
              <div className="playground-feature-item">
                <span className="playground-feature-icon" />
                <span>Auto-growing textarea with Enter submission</span>
              </div>
              <div className="playground-feature-item">
                <span className="playground-feature-icon" />
                <span>File attachment state with clear removal</span>
              </div>
              <div className="playground-feature-item">
                <span className="playground-feature-icon" />
                <span>Built on the Galaxy Blue studio token ramp</span>
              </div>
            </div>
          </div>

          <PromptLab />
        </div>
      </section>

      <section className="border-line" />

      {/* 03 / APPROACH & CAPABILITIES */}
      <section className="container">
        <div className="spacious-statement reveal">
          <span className="section-label">03 / Capabilities</span>
          <h2>Structured technology paired with visual craft</h2>
          <p>
            With a B.Tech background in Information Technology and UI/UX internship experience, I translate product
            requirements into maintainable interface systems and cohesive visual identities.
          </p>
          <Link href="/about" className="btn-text-link">
            Bio and studio details
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="capabilities-grid-layout reveal delay-1">
          <div className="capability-card">
            <div className="capability-card-top">
              <h3>Product and UX</h3>
            </div>
            <ul className="capability-block-list">
              <li>UI/UX architecture</li>
              <li>Product design</li>
              <li>Wireframing and flows</li>
              <li>Interactive prototyping</li>
              <li>Design systems</li>
            </ul>
          </div>

          <div className="capability-card accent-purple">
            <div className="capability-card-top">
              <h3>Visual and brand</h3>
            </div>
            <ul className="capability-block-list">
              <li>Brand identity</li>
              <li>Typography</li>
              <li>Grid and layout systems</li>
              <li>Digital campaigns</li>
              <li>Art direction</li>
            </ul>
          </div>

          <div className="capability-card accent-aqua">
            <div className="capability-card-top">
              <h3>Technology</h3>
            </div>
            <ul className="capability-block-list">
              <li>Frontend architecture</li>
              <li>React component tokens</li>
              <li>AI interface patterns</li>
              <li>Design to code handoff</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-line" />

      {/* 04 / CONTACT */}
      <section className="container">
        <div className="contact-magazine-layout reveal">
          <span className="section-label">04 / Contact</span>
          <h2>Let&apos;s build something clear</h2>

          <div className="contact-magazine-meta">
            <div className="contact-meta-desc">
              <p>Have a product role, project, or design collaboration in mind? Reach out directly.</p>
              <CopyEmailButton />
            </div>

            <div className="contact-links-grid">
              <a href="mailto:aangishah969@gmail.com" className="contact-bold-link">
                Email
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
              <a
                href="https://www.linkedin.com/in/aangishah969/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-bold-link"
              >
                LinkedIn
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
              <a
                href="https://github.com/aangi969"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-bold-link"
              >
                GitHub
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
