import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BRANDS, BRAND_FAQS, PERSONAL_PROFILE } from '../data/brand';
import { BrandMark } from './BrandMark';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  action?: { label: string; to: string };
}

const QUICK_PROMPTS = [
  'Drone services?',
  'What equipment do you use?',
  'How do I check pricing?',
  'Who is SkyGhost Zuhair?',
];

export const AskAssistant: React.FC = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi! I can help you explore ${PERSONAL_PROFILE.brandName} and ${BRANDS.skyghost.name} — drone shoots, DaVinci Resolve editing, promotions, equipment and bookings.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setShowBubble(true), 2400);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const answer = (raw: string) => {
    const q = raw.trim().toLowerCase();
    if (!q) return;

    let reply = '';
    let action: ChatMessage['action'];

    if (q.includes('drone') || q.includes('skyghost') || q.includes('aerial') || q.includes('wedding') || q.includes('real estate')) {
      reply =
        'SkyGhost Zuhair (@skyghost.zuhair) is my dedicated drone cinematography brand offering aerial photography, cinematic video, wedding/engagement/walimah coverage, events, resorts, real estate, travel and promotions using the DJI Mini 5 Pro.';
      action = { label: 'Explore Drone Services', to: '/drone-services/' };
    } else if (q.includes('edit') || q.includes('davinci') || q.includes('colour') || q.includes('color') || q.includes('reel')) {
      reply =
        'I edit videos and colour-grade footage in DaVinci Resolve — including Instagram Reels, YouTube videos, weddings, events and promotional videos.';
      action = { label: 'View Video Editing', to: '/video-editing/' };
    } else if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('quote')) {
      reply =
        'Editable package structures are listed on the Pricing page with [Price] placeholders ready for official rates. Submit the Contact form or DM on Instagram for a personalised quotation.';
      action = { label: 'Open Pricing', to: '/pricing/' };
    } else if (q.includes('equipment') || q.includes('gear') || q.includes('workflow') || q.includes('dji')) {
      reply =
        'My confirmed core workflow runs on the DJI Mini 5 Pro for aerial capture and DaVinci Resolve for editing & colour grading, alongside modern web and AI creative tools.';
      action = { label: 'Equipment & Workflow', to: '/equipment-workflow/' };
    } else if (q.includes('promo') || q.includes('business') || q.includes('market')) {
      reply =
        'I produce promotional reels, creative advertisements, product showcases and brand social content combining aerial footage and DaVinci Resolve editing.';
      action = { label: 'View Promotions', to: '/promotions/' };
    } else if (q.includes('contact') || q.includes('book') || q.includes('dm') || q.includes('instagram')) {
      reply =
        'Reach out directly via Instagram DM (@cyberghost.zuhair or @skyghost.zuhair) or submit the enquiry form on the Contact page.';
      action = { label: 'Go to Contact', to: '/contact/' };
    } else {
      const faq = BRAND_FAQS.find((f) =>
        q.split(/\s+/).some((w) => w.length > 3 && `${f.question} ${f.answer}`.toLowerCase().includes(w))
      );
      reply = faq
        ? faq.answer
        : 'Explore Services, Drone Services (SkyGhost Zuhair), Portfolio or Pricing — or send an enquiry on the Contact page.';
      action = { label: 'Contact & Booking', to: '/contact/' };
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: raw.trim() },
      { id: `a-${Date.now() + 1}`, role: 'assistant', text: reply, action },
    ]);
    setInput('');
  };

  return (
    <div className="cc" data-cc>
      {!open && showBubble && (
        <div className="cc-hello" id="cc-hello" style={{ display: 'block', opacity: 1, transform: 'none' }}>
          <p>Booking a drone shoot or edit? Ask about SkyGhost Zuhair or explore services.</p>
          <button
            type="button"
            onClick={() => {
              setShowBubble(false);
              navigate('/contact/');
            }}
          >
            Request a quote
          </button>
          <button
            type="button"
            onClick={() => {
              setShowBubble(false);
              setOpen(true);
            }}
          >
            Ask a question
          </button>
          <button
            type="button"
            className="cc-hello__x"
            aria-label="Dismiss"
            onClick={() => setShowBubble(false)}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M10 10 38 38M38 10 10 38" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Ask Cyberghost Zuhair assistant"
          data-lenis-prevent
          style={{
            position: 'fixed',
            right: '16px',
            bottom: '84px',
            width: 'min(372px, calc(100vw - 32px))',
            maxHeight: 'min(520px, calc(100vh - 110px))',
            background: '#0b0b0b',
            color: '#f4f4f2',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.14)',
            boxShadow: '0 28px 64px -20px rgba(0,0,0,0.85)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 135,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 16px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              background: '#111',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BrandMark size={26} />
              <div>
                <p style={{ fontSize: '13.5px', fontWeight: 600, lineHeight: 1.2 }}>
                  Ask Cyberghost Zuhair
                </p>
                <p style={{ fontSize: '11px', color: 'rgba(244,244,242,0.58)' }}>
                  CGZ · SkyGhost Zuhair guide
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '999px',
                display: 'grid',
                placeItems: 'center',
                color: 'rgba(244,244,242,0.72)',
                background: 'rgba(255,255,255,0.06)',
              }}
            >
              <X size={16} />
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  background: msg.role === 'user' ? '#f4f4f2' : 'rgba(255,255,255,0.07)',
                  color: msg.role === 'user' ? '#0b0b0b' : '#f4f4f2',
                  borderRadius:
                    msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  padding: '10px 14px',
                  fontSize: '13.5px',
                  lineHeight: 1.5,
                }}
              >
                <p>{msg.text}</p>
                {msg.action && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate(msg.action!.to);
                    }}
                    style={{
                      marginTop: '8px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#FB2629',
                    }}
                  >
                    {msg.action.label} <ArrowUpRight size={13} />
                  </button>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', padding: '0 14px 10px' }}>
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => answer(p)}
                style={{
                  fontSize: '11.5px',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(244,244,242,0.85)',
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              answer(input);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px 14px',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              background: '#0f0f0f',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about drone, editing, pricing..."
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                color: '#f4f4f2',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                background: '#FB2629',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? 'Close assistant' : 'Ask Cyberghost Zuhair'}
        aria-expanded={open}
        className="cc-launch"
        data-cc-launch
        onClick={() => {
          setShowBubble(false);
          setOpen((v) => !v);
        }}
      >
        <span className="cc-mark" aria-hidden="true">
          <BrandMark size={26} />
        </span>
        <span className="cc-ask" aria-hidden="true">Ask</span>
        <span className="cc-pill" aria-hidden="true">Ask Zuhair</span>
        <i className="cc-dot" aria-hidden="true" />
      </button>
    </div>
  );
};
