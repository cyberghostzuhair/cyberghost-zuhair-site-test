import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EQUIPMENT_ITEMS, WORKFLOW_STEPS } from '../data/brand';

export const EquipmentWorkflow: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-approach';
    document.title = 'Equipment & Workflow | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Gear &amp; Production Process
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '880px' }}>
            Equipment &amp; Workflow.
          </h1>
          <p className="cg-lead" style={{ marginTop: '16px', maxWidth: '680px' }}>
            Built around the confirmed DJI Mini 5 Pro and DaVinci Resolve pipeline — pairing
            aerial precision with disciplined post-production and modern web technology.
          </p>
        </div>
      </section>

      {/* Equipment Grid */}
      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 112px)' }} data-tone="dark">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {EQUIPMENT_ITEMS.map((eq) => (
              <div key={eq.id} className="cg-card" style={{ overflow: 'hidden' }}>
                <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                  <img src={eq.image} alt={eq.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '24px' }}>
                  <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: eq.status === 'Confirmed Workflow' ? '#FB2629' : 'rgba(244,244,242,0.5)', textTransform: 'uppercase' }}>
                    {eq.category} · {eq.status}
                  </p>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, marginTop: '8px' }}>{eq.name}</h2>
                  <p style={{ fontSize: '13.5px', opacity: 0.62, marginTop: '2px' }}>{eq.role}</p>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.6, opacity: 0.8, marginTop: '12px' }}>
                    {eq.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section style={{ background: '#fff', color: '#0b0b0b', paddingBlock: 'clamp(72px, 8vw, 112px)' }} data-tone="light">
        <div className="container">
          <p className="cg-eyebrow" style={{ color: '#0b0b0b' }}>
            <span className="cg-dot" /> Creative Process
          </p>
          <h2 className="cg-h2" style={{ marginTop: '12px', marginBottom: '40px' }}>
            From brief to final graded export.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '18px' }}>
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.number} className="cg-card--light" style={{ padding: '28px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#970102' }}>{step.number}</span>
                <h3 style={{ fontSize: '22px', fontWeight: 600, marginTop: '10px' }}>{step.title}</h3>
                <p style={{ fontSize: '14.5px', lineHeight: 1.55, opacity: 0.78, marginTop: '10px' }}>
                  {step.description}
                </p>
                <ul role="list" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {step.details.map((d) => (
                    <li key={d} style={{ fontSize: '13px', opacity: 0.72 }}>
                      — {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '36px' }}>
            <Link to="/contact/" className="cg-btn cg-btn--dark">
              Start a Project <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
