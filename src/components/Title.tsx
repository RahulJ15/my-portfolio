import { useEffect } from 'react';
import { contact, profile } from '../content';
import { go } from '../router';
import { Mascot, PixelBlob } from './blocks';

export default function Title() {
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

      <p className="kicker serif-italic">INTRODUCING</p>
      <h1 className="hero-title">
        <span className="serif-italic">RAHUL</span>
        <span className="serif-italic">JIANDANI</span>
      </h1>
      <div className="hero-foot">
        <span className="slant-tag serif-italic">{profile.tagline.toUpperCase()}</span>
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

      <button className="press-start pixel" onClick={() => go('map')}>
        <span className="blink">▶</span> PRESS START
      </button>
      <p className="mono title-links">
        <a className="link" href={contact.resume} target="_blank" rel="noreferrer">
          resume ↗
        </a>
        <span aria-hidden> · </span>
        <a className="link" href={`mailto:${contact.email}`}>
          email ↗
        </a>
      </p>
    </header>
  );
}
