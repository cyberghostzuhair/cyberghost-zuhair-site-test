import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const Terms: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="terms"
    fallbackBodyClass="page-legal"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
