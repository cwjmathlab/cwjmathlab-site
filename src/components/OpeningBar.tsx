import React from 'react';

/** 2028학년도 대비 대개강 — 코어반 개강일(1/10)까지 D-day */
export function daysToOpening(now = new Date()): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((new Date(2027, 0, 10).getTime() - today) / 86400000);
}

/** 사이트 전 페이지 상단 — 대개강 홍보 띠 (개강일 지나면 자동 숨김) */
export const OpeningBar: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const d = daysToOpening();
  if (d < 0) return null;
  return (
    <button type="button" onClick={onClick} style={{
      width: '100%', border: 'none', cursor: 'pointer', background: 'var(--accent-red)', color: '#fff',
      padding: '0.7rem 1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap',
      gap: '0.3rem 0.8rem', fontSize: '0.95rem', fontWeight: 700, textAlign: 'center', wordBreak: 'keep-all',
    }}>
      <span style={{ background: '#fff', color: 'var(--accent-red)', borderRadius: '999px', padding: '0.1rem 0.6rem', fontWeight: 900 }}>
        대개강 {d === 0 ? 'D-DAY' : `D-${d}`}
      </span>
      <span>예비고3 · 2028학년도 대비 수리논술 · 코어반 1/10(일) · 플러스반 3/7(일)</span>
      <span style={{ textDecoration: 'underline' }}>커리큘럼 보기 →</span>
    </button>
  );
};
