'use client';

import { ArrowUpRight } from 'lucide-react';
import React, { useState } from 'react';

export default function ContactComposer() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product design role');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic}${name.trim() ? ` — ${name.trim()}` : ''}`);
    const body = encodeURIComponent(
      `Hi Aangi,\n\n${message.trim()}\n\nBest,\n${name.trim() || 'Visitor'}${email.trim() ? `\n${email.trim()}` : ''}`
    );
    window.location.href = `mailto:aangishah969@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-form-card reveal delay-1">
      <div>
        <span className="section-label">Direct message</span>
        <h3 style={{ marginBottom: '12px' }}>Start a conversation</h3>
        <p style={{ marginBottom: '24px' }}>
          Open to Product Design, UI/UX, Design Systems, and Brand Identity opportunities. Fill out the form to
          compose an email directly.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Location: </span>
            Anand, Gujarat, India
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Focus: </span>
            UI/UX · Product Design · Brand Systems
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Status: </span>
            Available for work
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="contact-field-group">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            className="contact-input"
            placeholder="Aarav Patel"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="contact-field-group">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            className="contact-input"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="contact-field-group">
          <label htmlFor="contact-topic">Topic</label>
          <select
            id="contact-topic"
            className="contact-input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="Product design role">Product design or UI/UX role</option>
            <option value="Brand and visual design">Brand identity or visual design</option>
            <option value="Design system collaboration">Design system collaboration</option>
            <option value="General inquiry">General inquiry</option>
          </select>
        </div>
        <div className="contact-field-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            rows={4}
            className="contact-input"
            placeholder="Project scope, timeline, or role details"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-primary-cta">
          Open in email client
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </button>
      </form>
    </div>
  );
}
