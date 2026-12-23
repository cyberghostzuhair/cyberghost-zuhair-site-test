import React from 'react';
import { OriginalPageView } from '../components/OriginalPageView';

export const ClientStories: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="client-stories"
    fallbackBodyClass="page-stories"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
