import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const WhatWeCreate: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="what-we-create"
    fallbackBodyClass="page-create"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
