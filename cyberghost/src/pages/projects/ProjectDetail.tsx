import React from 'react';
import { useParams } from 'react-router-dom';
import { OriginalPageView } from '../../components/OriginalPageView';

export const ProjectDetail: React.FC<{ onToneChange: (tone: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const key = `project-${slug || 'aivinci'}`;
  return (
    <OriginalPageView
      key={key}
      pageKey={key}
      fallbackBodyClass="page-project"
      defaultTone="dark"
      onToneChange={onToneChange}
    />
  );
};
