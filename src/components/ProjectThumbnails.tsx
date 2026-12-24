'use client';

import React from 'react';

export function ProjectThumbnail({ slug }: { slug: string }) {
  switch (slug) {
    case 'scholarflex':
      return (
        <div className="project-mockup-stage stage-galaxy">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--pantone-aqua-splash)' }}>
              Scholarflex · 40+ screens
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'var(--text-on-dark)',
              }}
            >
              Student platform
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              color: 'var(--text-primary)',
              borderRadius: '12px',
              padding: '16px',
              border: '1px solid rgba(17, 24, 39, 0.08)',
              display: 'grid',
              gridTemplateColumns: '0.38fr 1fr',
              gap: '16px',
            }}
          >
            <div
              style={{
                borderRight: '1px solid var(--border-hairline)',
                paddingRight: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  padding: '6px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--pantone-galaxy-blue)',
                  color: '#FFFFFF',
                }}
              >
                Dashboard
              </div>
              <div style={{ fontSize: '11px', padding: '6px 8px', color: 'var(--text-secondary)' }}>Playlists</div>
              <div style={{ fontSize: '11px', padding: '6px 8px', color: 'var(--text-secondary)' }}>NOC letter</div>
              <div style={{ fontSize: '11px', padding: '6px 8px', color: 'var(--text-secondary)' }}>Analytics</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                    Internship and learning
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    Playlists · Activity · NOC status
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--bg-raised)',
                    color: 'var(--pantone-galaxy-blue)',
                    fontWeight: 500,
                  }}
                >
                  Approved
                </span>
              </div>
              <div style={{ height: '6px', backgroundColor: 'var(--bg-raised)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '82%', height: '100%', backgroundColor: 'var(--pantone-aqua-splash)' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: '8px',
                    padding: '8px',
                    fontSize: '11px',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Video analytics</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Tracked</span>
                </div>
                <div
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: '8px',
                    padding: '8px',
                    fontSize: '11px',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Documents</span>
                  <span style={{ color: 'var(--pantone-virtual-pink)', fontWeight: 500 }}>NOC letter</span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'rgba(244, 244, 248, 0.8)',
            }}
          >
            <span>Web app and landing page</span>
            <span>Figma</span>
          </div>
        </div>
      );

    case 'vezgo':
      return (
        <div
          className="project-mockup-stage"
          style={{ backgroundColor: 'var(--bg-raised)', color: 'var(--text-primary)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
              VezGo · iPhone 13/14 frame
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-hairline)',
                color: 'var(--pantone-virtual-pink)',
              }}
            >
              100+ screens
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch' }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-hairline)',
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--pantone-virtual-pink)' }}>
                Flow 01
              </span>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>Rider insurance</div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Plan selection, KYC card, and policy confirmation
              </div>
              <div
                style={{
                  height: '24px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--pantone-virtual-pink)',
                  color: '#FFFFFF',
                  fontSize: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Continue
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-hairline)',
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--pantone-galaxy-blue)' }}>
                Flow 02
              </span>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>Packing prize</div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Step-by-step packing cards and bottom nav
              </div>
              <div
                style={{
                  height: '24px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-raised)',
                  color: 'var(--text-primary)',
                  fontSize: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Confirmed
              </div>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
            Onboarding · Insurance · Packing · Confirmation
          </div>
        </div>
      );

    case 'product':
      return (
        <div
          className="project-mockup-stage"
          style={{ backgroundColor: 'var(--pantone-striking-purple)', color: '#FFFFFF' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#F4F4F8' }}>
              Product system · 3 user roles
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255,255,255,0.14)',
              }}
            >
              Admin · PM · User
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              color: 'var(--text-primary)',
              borderRadius: '12px',
              padding: '14px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
            }}
          >
            {[
              { col: 'To do', item: 'Sprint setup', tag: 'Admin' },
              { col: 'In progress', item: 'Sub-task timer', tag: '00:42:18' },
              { col: 'Review', item: 'Worklog report', tag: 'Done' },
            ].map((k) => (
              <div
                key={k.col}
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderRadius: '8px',
                  padding: '8px',
                  border: '1px solid var(--border-hairline)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                  {k.col}
                </span>
                <div style={{ fontSize: '11px', fontWeight: 500 }}>{k.item}</div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--pantone-striking-purple)',
                  }}
                >
                  {k.tag}
                </span>
              </div>
            ))}
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(244,244,248,0.85)' }}>
            Kanban · Sub-task timer · Worklog · Performance
          </div>
        </div>
      );

    case 'vezgo-admin':
      return (
        <div
          className="project-mockup-stage"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
              VezGo Admin · 27 desktop screens
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: 'var(--bg-raised)',
                color: 'var(--pantone-galaxy-blue)',
              }}
            >
              Desktop + Mobile
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.65fr', gap: '12px' }}>
            <div
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-hairline)',
                borderRadius: '10px',
                padding: '10px',
                display: 'grid',
                gridTemplateColumns: '56px 1fr',
                gap: '8px',
              }}
            >
              <div
                style={{
                  backgroundColor: 'var(--pantone-galaxy-blue)',
                  borderRadius: '6px',
                  padding: '6px',
                  color: '#FFFFFF',
                  fontSize: '10px',
                }}
              >
                Admin
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11px', fontWeight: 500 }}>Orders and users</div>
                <div style={{ height: '6px', backgroundColor: 'var(--pantone-aqua-splash)', borderRadius: '3px', width: '78%' }} />
                <div style={{ height: '6px', backgroundColor: 'var(--border-strong)', borderRadius: '3px', width: '56%' }} />
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--pantone-galaxy-blue)',
                color: '#FFFFFF',
                borderRadius: '10px',
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--pantone-aqua-splash)' }}>
                Super admin
              </span>
              <div style={{ fontSize: '11px' }}>Mobile checks</div>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
            Role permissions · Side nav · App bar
          </div>
        </div>
      );

    case 'exotic':
      return (
        <div
          className="project-mockup-stage"
          style={{ backgroundColor: 'var(--pantone-aqua-splash)', color: 'var(--text-primary)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>Exotic360 · Agency</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: '#FFFFFF',
              }}
            >
              Site + Brochure
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '14px',
              border: '1px solid var(--border-hairline)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', borderBottom: '1px solid var(--border-hairline)', paddingBottom: '8px' }}>
              <span style={{ fontWeight: 500 }}>Exotic360</span>
              <span style={{ color: 'var(--text-muted)' }}>Mega navigation menu</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', fontSize: '11px' }}>
              <div style={{ backgroundColor: 'var(--bg-canvas)', padding: '8px', borderRadius: '6px' }}>14 sections</div>
              <div style={{ backgroundColor: 'var(--bg-canvas)', padding: '8px', borderRadius: '6px' }}>Logo variants</div>
              <div style={{ backgroundColor: 'var(--bg-canvas)', padding: '8px', borderRadius: '6px' }}>Print brochure</div>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
            Website redesign · Exotic360 identity
          </div>
        </div>
      );

    case 'exostock':
      return (
        <div
          className="project-mockup-stage"
          style={{ backgroundColor: 'var(--pantone-moonscape)', color: '#FFFFFF' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--pantone-moonlite-mauve)' }}>
              ExoStock redesign
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255,255,255,0.12)',
              }}
            >
              Pages d to d4
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ backgroundColor: '#FFFFFF', color: 'var(--text-primary)', borderRadius: '10px', padding: '12px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                Exploration 01
              </span>
              <div style={{ fontSize: '13px', fontWeight: 500, marginTop: '4px' }}>Design 1</div>
            </div>
            <div style={{ backgroundColor: 'var(--pantone-galaxy-blue)', color: '#FFFFFF', borderRadius: '10px', padding: '12px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--pantone-aqua-splash)' }}>
                Chosen direction
              </span>
              <div style={{ fontSize: '13px', fontWeight: 500, marginTop: '4px' }}>Design 2 + d to d4</div>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(244,244,248,0.85)' }}>
            Website page · 5 long inner designs
          </div>
        </div>
      );

    case 'branding':
      return (
        <div
          className="project-mockup-stage"
          style={{ backgroundColor: 'var(--bg-raised)', color: 'var(--text-primary)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
              Identity systems
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-hairline)',
              }}
            >
              3 brands
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', height: '72%' }}>
            <div
              style={{
                backgroundColor: 'var(--pantone-virtual-pink)',
                color: '#FFFFFF',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>01</span>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>VezGo</div>
            </div>
            <div
              style={{
                backgroundColor: 'var(--pantone-moonlite-mauve)',
                color: 'var(--text-primary)',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>02</span>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>Nirvani</div>
            </div>
            <div
              style={{
                backgroundColor: 'var(--pantone-galaxy-blue)',
                color: '#FFFFFF',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--pantone-aqua-splash)' }}>
                03
              </span>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>EloraDesigns</div>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
            Logos · Wordmarks · Color systems
          </div>
        </div>
      );

    case 'arunika':
    default:
      return (
        <svg width="100%" height="100%" viewBox="0 0 600 380" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="24" width="552" height="332" rx="12" fill="#FFFFFF" stroke="#D28FAF" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="300" cy="164" r="92" stroke="#AAABC4" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="300" cy="164" r="64" stroke="#D28FAF" strokeWidth="1" strokeOpacity="0.6" />
          <line x1="120" y1="164" x2="480" y2="164" stroke="#AAABC4" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="300" y1="56" x2="300" y2="272" stroke="#AAABC4" strokeWidth="0.6" strokeOpacity="0.5" />
          <g transform="translate(300, 150)">
            <text x="-48" y="30" fill="#2B4D7D" fontFamily="Georgia, serif" fontSize="112" fontWeight="400">
              A
            </text>
            <text x="0" y="46" fill="#924E87" fontFamily="Georgia, serif" fontSize="112" fontWeight="400">
              S
            </text>
            <path d="M -80,18 C -50,45 -30,0 -10,0 C 20,0 55,42 85,15" stroke="#C6174D" strokeWidth="3" fill="none" strokeLinecap="round" />
            <line x1="-120" y1="104" x2="-16" y2="104" stroke="#74606C" strokeWidth="1" />
            <line x1="16" y1="104" x2="120" y2="104" stroke="#74606C" strokeWidth="1" />
            <text x="0" y="84" fill="#1A2B47" fontFamily="sans-serif" fontSize="14" fontWeight="500" letterSpacing="0.2em" textAnchor="middle">
              Arunika Studio
            </text>
            <text x="0" y="126" fill="#74606C" fontFamily="monospace" fontSize="9" fontWeight="400" textAnchor="middle">
              Design · Create · Inspire
            </text>
          </g>
        </svg>
      );
  }
}
