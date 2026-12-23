import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const OurApproach: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="our-approach"
    fallbackBodyClass="page-approach"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
