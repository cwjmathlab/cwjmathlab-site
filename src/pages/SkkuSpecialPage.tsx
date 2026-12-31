import React, { useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CompetitionInsight } from '../components/skku-special/CompetitionInsight';
import { CutHistory } from '../components/skku-special/CutHistory';
import { AvgScoreByUnit } from '../components/skku-special/AvgScoreByUnit';

type Props = {
  onNavigate: (path: string) => void;
};

export const SkkuSpecialPage: React.FC<Props> = ({ onNavigate }) => {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="container" style={{ padding: '3rem 1.5rem 0' }}>
        <button type="button" onClick={() => onNavigate('/schools/sungkyunkwan')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--primary-forest)', cursor: 'pointer', fontSize: '0.95rem' }}>
          ← 성균관대 상세
        </button>
        <h1 className="section-title" style={{ marginTop: '1.5rem' }}>성균관대 수리논술 합격컷 · 평균점수</h1>
      </div>
      <CompetitionInsight />
      <AvgScoreByUnit />
      <CutHistory />
    </div>
  );
};
