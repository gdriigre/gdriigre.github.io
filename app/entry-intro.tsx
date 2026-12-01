'use client';

import { useState } from 'react';

/* oxlint-disable next/no-img-element */
export function EntryIntro() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="entry-intro"
      aria-hidden="true"
      onClick={() => setDismissed(true)}
      onAnimationEnd={(event) => {
        if (event.animationName === 'entry-intro-exit') setDismissed(true);
      }}
    >
      <div className="entry-intro-glow" />

      <div className="entry-intro-stage">
        <p className="entry-intro-kicker">CREATIVE PORTFOLIO · 2026</p>
        <div className="entry-intro-name">
          <span>XIE DA</span><i>.</i>
        </div>
        <div className="entry-intro-rule">
          <span />
          <small>MADE OF IDEAS</small>
          <span />
        </div>
      </div>

      <div className="entry-intro-character">
        <div className="entry-intro-greeting">
          <strong>HI!</strong>
          <span>欢迎来看看。</span>
        </div>
        <img src="/images/character-gaze.png" alt="" />
      </div>
    </div>
  );
}
