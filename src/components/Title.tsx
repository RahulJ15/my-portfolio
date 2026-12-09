import { useEffect } from 'react';
import { contact, profile } from '../content';
import { go } from '../router';
import { Logo, Mascot, PixelBlob } from './blocks';

export default function Title({ hiScore }: { hiScore: number }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go('map');
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  return (
    <header className="hero">
      <PixelBlob />
      <Mascot className="hero-mascot" alt="Pixel-art Rahul presenting the portfolio" />
      <div className="hero-corner tl mono">[ portfolio v2.0 ]</div>
      <div className="hero-corner tr mono">HI-SCORE {String(hiScore).padStart(6, '0')}</div>

      <p className="kicker serif-italic">INTRODUCING</p>
      <h1 className="hero-title">
        <span className="serif-italic">RAHUL</span>
        <span className="pixel">JIANDANI</span>
      </h1>
      <div className="hero-foot">
        <span className="serif-italic">MS CS</span>
        <span className="slant-tag serif-italic">{profile.tagline.toUpperCase()}</span>
        <span className="pixel usc-mark">
          @USC
          <Logo name="University of Southern California" className="logo-hero" />
        </span>
      </div>

      <p className="mono hook">
        {/* each phrase stays on one line; only the separators can wrap */}
        {profile.hook.split(' · ').map((part, i) => (
          <span key={part}>
            {i > 0 && ' · '}
            <span className="nowrap">{part}</span>
          </span>
        ))}
      </p>

      <div className="title-actions">
        <button className="press-start pixel" onClick={() => go('map')}>
          <span className="blink">▶</span> PRESS START
        </button>
        <a className="title-link pixel" href={contact.resume} target="_blank" rel="noreferrer">
          RESUME ↗
        </a>
        <a className="title-link pixel" href={`mailto:${contact.email}`}>
          EMAIL ↗
        </a>
      </div>
      <p className="mono dim hint keys-only">enter to start · ← → to move · esc to go back</p>
    </header>
  );
}
