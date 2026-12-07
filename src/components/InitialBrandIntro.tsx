'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export function InitialBrandIntro() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const staticTimer = window.setTimeout(() => setVisible(false), 1200);
      return () => window.clearTimeout(staticTimer);
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 1950);
    const removeTimer = window.setTimeout(() => setVisible(false), 2350);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${exiting ? ' brand-intro--exit' : ''}`}
      role="status"
      aria-label="Loading MailMyCertificate"
    >
      <div className="brand-intro__glow" aria-hidden="true" />
      <div className="brand-intro__content">
        <div className="brand-intro__lockup">
          <span className="brand-intro__mark">
            <Image src="/brand-symbol.svg" alt="" width={112} height={112} priority />
            <span className="brand-intro__stamp" aria-hidden="true" />
            <span className="brand-intro__spark brand-intro__spark--one" aria-hidden="true" />
            <span className="brand-intro__spark brand-intro__spark--two" aria-hidden="true" />
            <span className="brand-intro__spark brand-intro__spark--three" aria-hidden="true" />
          </span>
          <Image
            src="/brand-wordmark.svg"
            alt=""
            width={420}
            height={86}
            priority
            className="brand-intro__wordmark"
          />
        </div>
        <p className="brand-intro__tagline">Certificates, ready to deliver.</p>
        <span className="brand-intro__track" aria-hidden="true">
          <span className="brand-intro__progress" />
        </span>
      </div>
    </div>
  );
}
