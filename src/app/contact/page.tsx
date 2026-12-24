import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import ContactComposer from '@/components/ContactComposer';
import CopyEmailButton from '@/components/CopyEmailButton';

export const metadata: Metadata = {
  title: 'Contact — Aangi Shah',
  description: 'Get in touch with Product Designer Aangi Shah for product design, UI/UX system development, or brand identity.',
};

export default function ContactPage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="contact-magazine-layout reveal">
          <span className="section-label">04 / Contact</span>
          <h2>Let&apos;s build something clear</h2>

          <div className="contact-magazine-meta">
            <div className="contact-meta-desc">
              <p>Have a project, role, or design idea you want to discuss? Reach out directly.</p>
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

        <ContactComposer />
      </div>
    </section>
  );
}
