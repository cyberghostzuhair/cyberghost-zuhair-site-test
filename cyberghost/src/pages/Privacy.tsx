import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const Privacy: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="privacy"
    fallbackBodyClass="page-legal"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
