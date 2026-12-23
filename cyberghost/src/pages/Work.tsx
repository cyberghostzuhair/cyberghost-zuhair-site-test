import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const Work: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="work"
    fallbackBodyClass="page-work"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
