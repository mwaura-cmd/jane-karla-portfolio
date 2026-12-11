import { useEffect, useState } from 'react';
import { model } from '../data/modelData';

const visitKey = 'ms-karla-opening';

export function OpeningReveal() {
  const [visible, setVisible] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return sessionStorage.getItem(visitKey) !== 'seen';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(visitKey, 'seen');
    } catch {
      // The reveal can run again on a later visit if browser storage is disabled.
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="opening-reveal" aria-hidden="true" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget) setVisible(false);
    }}>
      <span>{model.name}</span>
    </div>
  );
}
