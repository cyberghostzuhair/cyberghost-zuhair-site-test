import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'zl_privacy_choice';

export const PrivacyBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const t = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(t);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const choose = (choice: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="cb is-in"
      role="dialog"
      aria-label="Your privacy"
      aria-live="polite"
    >
      <h2 className="cb__t">Your privacy</h2>
      <p className="cb__p">
        We use minimal local storage to remember your preferences and keep this experience smooth.
        No invasive ad tracking is enabled.
      </p>
      <div className="cb__row">
        <button
          type="button"
          className="cb__btn"
          onClick={() => choose('rejected')}
        >
          Reject all
        </button>
        <button
          type="button"
          className="cb__btn cb__btn--pri"
          onClick={() => choose('accepted')}
        >
          Accept
        </button>
      </div>
    </div>
  );
};
