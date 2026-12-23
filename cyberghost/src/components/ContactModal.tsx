import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const SCOPES = [
  'Web Design & Development',
  'Branding & Creative',
  'Digital Marketing',
  'Social Media & Content',
  'Search & AI Visibility',
  'AI & Business Automation',
  'XR & Creative Lab',
];

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setError('');
    if (initialTopic) {
      setMessage((prev) => (prev ? prev : `Hi Zyberlane, I'd like to discuss: ${initialTopic}. `));
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, initialTopic, onClose]);

  if (!isOpen) return null;

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Tell us a little about your project or idea.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a conversation"
      data-lenis-prevent
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        background: 'rgba(0,0,0,0.84)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(760px, 100%)',
          maxHeight: 'calc(100vh - 40px)',
          overflowY: 'auto',
          background: '#0b0b0b',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: '28px',
          padding: '28px',
          color: '#f4f4f2',
          boxShadow: '0 40px 100px rgba(0,0,0,0.85)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: '20px',
            gap: '16px',
          }}
        >
          <div>
            <p
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(244,244,242,0.6)',
                marginBottom: '8px',
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#FB2629',
                }}
              />
              Direct 1:1 Collaboration
            </p>
            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 40px)',
                fontWeight: 600,
                letterSpacing: '-0.04em',
                lineHeight: 1.05,
              }}
            >
              Start a Conversation
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close contact dialog"
            onClick={onClose}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.08)',
              display: 'grid',
              placeItems: 'center',
              color: '#f4f4f2',
              flexShrink: 0,
            }}
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div
            style={{
              padding: '32px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <CheckCircle2 size={44} color="#FB2629" />
            <h3 style={{ fontSize: '24px', fontWeight: 600, letterSpacing: '-0.03em' }}>
              Brief received — thank you, {name}.
            </h3>
            <p style={{ maxWidth: '460px', fontSize: '15px', color: 'rgba(244,244,242,0.74)', lineHeight: 1.6 }}>
              This local preview captured your enquiry cleanly. To reach Zyberlane directly, email{' '}
              <a
                href={`mailto:contact@zyberlane.com?subject=${encodeURIComponent(
                  `Project Enquiry — ${name}`
                )}&body=${encodeURIComponent(
                  `${message}\n\nScopes: ${selectedScopes.join(', ') || 'General'}\nReply to: ${email}`
                )}`}
                style={{ color: '#f4f4f2', textDecoration: 'underline' }}
              >
                contact@zyberlane.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              style={{
                marginTop: '8px',
                height: '44px',
                padding: '0 24px',
                borderRadius: '14px',
                background: '#f4f4f2',
                color: '#0b0b0b',
                fontWeight: 500,
              }}
            >
              Back to site
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '14px',
              }}
            >
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                <span style={{ color: 'rgba(244,244,242,0.7)' }}>Your name *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Perera"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    padding: '12px 14px',
                    color: '#f4f4f2',
                    outline: 'none',
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                <span style={{ color: 'rgba(244,244,242,0.7)' }}>Email address *</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    padding: '12px 14px',
                    color: '#f4f4f2',
                    outline: 'none',
                  }}
                />
              </label>
            </div>

            <div>
              <p style={{ fontSize: '13px', color: 'rgba(244,244,242,0.7)', marginBottom: '8px' }}>
                What are we exploring? (optional)
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {SCOPES.map((scope) => {
                  const active = selectedScopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => toggleScope(scope)}
                      style={{
                        fontSize: '12.5px',
                        padding: '7px 12px',
                        borderRadius: '999px',
                        border: active
                          ? '1px solid #FB2629'
                          : '1px solid rgba(255,255,255,0.16)',
                        background: active
                          ? 'rgba(251,38,41,0.16)'
                          : 'rgba(255,255,255,0.04)',
                        color: active ? '#fff' : 'rgba(244,244,242,0.82)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
              <span style={{ color: 'rgba(244,244,242,0.7)' }}>Tell us about your idea *</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, timeline, or anything you have in mind. You don't need a perfect brief."
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  color: '#f4f4f2',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </label>

            {error && (
              <p
                role="alert"
                style={{
                  fontSize: '13px',
                  color: '#ff5c5e',
                  background: 'rgba(251,38,41,0.12)',
                  padding: '10px 14px',
                  borderRadius: '10px',
                }}
              >
                {error}
              </p>
            )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                marginTop: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', opacity: 0.72 }}>
                <a
                  href="mailto:contact@zyberlane.com"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Mail size={14} /> contact@zyberlane.com
                </a>
                <a
                  href="https://wa.me/94711524659"
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  WhatsApp <ArrowUpRight size={13} />
                </a>
              </div>

              <button
                type="submit"
                style={{
                  height: '48px',
                  padding: '0 24px',
                  borderRadius: '14px',
                  background: '#f4f4f2',
                  color: '#0b0b0b',
                  fontWeight: 600,
                  fontSize: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                Send Enquiry <ArrowUpRight size={16} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
