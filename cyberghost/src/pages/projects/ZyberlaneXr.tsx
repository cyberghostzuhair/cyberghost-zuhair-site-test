import React from 'react';
import { OriginalPageView } from '../../components/OriginalPageView';

export const ZyberlaneXr: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => (
  <OriginalPageView
    pageKey="project-zyberlane-xr"
    fallbackBodyClass="page-project"
    defaultTone="dark"
    onToneChange={onToneChange}
  />
);
