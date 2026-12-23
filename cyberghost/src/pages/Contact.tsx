import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, Mail } from 'lucide-react';
import { BRANDS, CONTACT_DETAILS, PERSONAL_PROFILE } from '../data/brand';

export const Contact: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(CONTACT_DETAILS.enquiryTypes[0]);
  const [budget, setBudget] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.className = 'page-contact';
    document.title = 'Contact & Booking | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    if (!description.trim()) {
      setError('Please share a brief description of your shoot, edit or project.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="cg-page-hero" data-tone="dark" style={{ paddingBottom: 'clamp(72px, 8vw, 120px)' }}>
      <div className="container">
        <p className="cg-eyebrow">
          <span className="cg-dot" /> Contact &amp; Booking
        </p>
        <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '820px' }}>
          Let’s create something elevated.
        </h1>
        <p className="cg-lead" style={{ marginTop: '16px', maxWidth: '680px' }}>
          {CONTACT_DETAILS.bookingNote}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px',
            marginTop: '44px',
            alignItems: 'start',
          }}
        >
          {/* Left Sidebar — Real Portrait & Verified Direct Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="cg-card" style={{ overflow: 'hidden' }}>
              <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                <img
                  src={PERSONAL_PROFILE.heroPortrait}
                  alt="Cyberghost Zuhair flying his drone at golden sunset"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%' }}
                />
              </div>
              <div style={{ padding: '20px' }}>
                <p style={{ fontSize: '15px', fontWeight: 600 }}>{PERSONAL_PROFILE.fullName}</p>
                <p style={{ fontSize: '13px', opacity: 0.65, marginTop: '2px' }}>
                  {PERSONAL_PROFILE.handle} · {BRANDS.skyghost.handle}
                </p>
              </div>
            </div>

            <div className="cg-card" style={{ padding: '26px' }}>
              <p style={{ fontSize: '11.5px', letterSpacing: '0.12em', color: '#FB2629', textTransform: 'uppercase', fontWeight: 600 }}>
                Verified Direct Channels
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                {CONTACT_DETAILS.whatsappVerified && (
                  <a
                    href={CONTACT_DETAILS.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cg-btn cg-btn--red"
                    style={{ justifyContent: 'space-between' }}
                  >
                    <span>WhatsApp · {CONTACT_DETAILS.whatsappVerified}</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                <a
                  href={PERSONAL_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cg-btn cg-btn--light"
                  style={{ justifyContent: 'space-between' }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Instagram size={16} /> @cyberghost.zuhair
                  </span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href={BRANDS.skyghost.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cg-btn cg-btn--outline"
                  style={{ justifyContent: 'space-between' }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Instagram size={16} /> @skyghost.zuhair
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="cg-card" style={{ padding: '26px' }}>
              <p style={{ fontSize: '11.5px', letterSpacing: '0.12em', opacity: 0.56, textTransform: 'uppercase', fontWeight: 600 }}>
                Email Contact (Editable)
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '15px' }}>
                <Mail size={16} color="#FB2629" />
                {CONTACT_DETAILS.emailVerified || CONTACT_DETAILS.emailPlaceholder}
              </p>
              <p style={{ fontSize: '12.5px', opacity: 0.55, marginTop: '8px', lineHeight: 1.5 }}>
                WhatsApp {CONTACT_DETAILS.whatsappVerified} was confirmed directly on your official
                SkyGhost Zuhair poster. Add your business email in <code>src/data/brand/contact.ts</code>.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="cg-card" style={{ padding: 'clamp(24px, 4vw, 36px)' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '32px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
                <CheckCircle2 size={44} color="#34d399" />
                <h2 style={{ fontSize: '26px', fontWeight: 600 }}>Enquiry captured, {name}!</h2>
                <p style={{ fontSize: '14.5px', opacity: 0.78, maxWidth: '420px', lineHeight: 1.6 }}>
                  This preview captured your booking request for <strong>{service}</strong>. For
                  immediate direct confirmation, DM{' '}
                  <a href={service.toLowerCase().includes('drone') ? BRANDS.skyghost.instagramUrl : PERSONAL_PROFILE.instagramUrl} target="_blank" rel="noreferrer" style={{ color: '#FB2629', textDecoration: 'underline' }}>
                    Instagram
                  </a>
                  .
                </p>
                <button type="button" className="cg-btn cg-btn--outline" onClick={() => setSubmitted(false)}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                    <span style={{ opacity: 0.72 }}>Customer name *</span>
                    <input
                      type="text"
                      className="cg-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                    <span style={{ opacity: 0.72 }}>Email *</span>
                    <input
                      type="email"
                      className="cg-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                  <span style={{ opacity: 0.72 }}>Service required</span>
                  <select className="cg-input" value={service} onChange={(e) => setService(e.target.value)}>
                    {CONTACT_DETAILS.enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                    <span style={{ opacity: 0.72 }}>Budget (optional)</span>
                    <input
                      type="text"
                      className="cg-input"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. flexible / custom quote"
                    />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                    <span style={{ opacity: 0.72 }}>Preferred date (optional)</span>
                    <input
                      type="date"
                      className="cg-input"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </label>
                </div>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                  <span style={{ opacity: 0.72 }}>Project description *</span>
                  <textarea
                    rows={4}
                    className="cg-input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share your location, shoot goals, footage length, or creative idea..."
                    style={{ resize: 'vertical' }}
                  />
                </label>

                {error && (
                  <p role="alert" style={{ fontSize: '13px', color: '#ff5c5e', background: 'rgba(251,38,41,0.12)', padding: '10px 14px', borderRadius: '10px' }}>
                    {error}
                  </p>
                )}

                <button type="submit" className="cg-btn cg-btn--red" style={{ width: '100%' }}>
                  Submit Enquiry <ArrowUpRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
