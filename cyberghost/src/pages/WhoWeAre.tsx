import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const WhoWeAre: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="who-we-are"
    fallbackBodyClass="page-who"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
