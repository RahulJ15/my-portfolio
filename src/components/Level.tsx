import { useEffect, useState } from 'react';
import { contact, education, experience, extras, magazine, projects, publications, talents } from '../content';
import { LEVELS, SUPERPOWERS, type LevelDef } from '../levels';
import { go } from '../router';
import { Bullets, Dialogue, EduEntry, JobEntry, Logo, ProjectCard, PubEntry, StageLabel, SuperPowers } from './blocks';
import MagPlayer from './MagPlayer';
import Medha from './Medha';
import Tennis from './Tennis';
import { ContactLinks } from './WorldMap';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const introKey = (id: string) => `rj-intro-${id}`;
/** The "LEVEL 1-1" splash plays only the first time a level is entered in a session. */
const shouldIntro = (id: string) => !reducedMotion() && !sessionStorage.getItem(introKey(id));

type Props = { level: LevelDef; onClear: (id: string) => void; best: number; onRally: (r: number) => void };

export default function Level({ level, onClear, best, onRally }: Props) {
  const [intro, setIntro] = useState(() => shouldIntro(level.id));

  useEffect(() => {
    onClear(level.id);
    if (!shouldIntro(level.id)) {
      setIntro(false);
      return;
    }
    sessionStorage.setItem(introKey(level.id), '1');
    setIntro(true);
    const t = setTimeout(() => setIntro(false), 1400);
    return () => clearTimeout(t);
  }, [level.id, onClear]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') go('map');
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const i = LEVELS.indexOf(level);
  const prev = LEVELS[i - 1];
  const next = LEVELS[i + 1];

  return (
    <main className="screen level">
      {intro && (
        <div className="level-intro" onClick={() => setIntro(false)}>
          <span className="pixel">{level.bonus ? 'BONUS STAGE' : `LEVEL ${level.code}`}</span>
          <span className="serif-italic">{level.name}</span>
        </div>
      )}

      <header className="screen-title">
        <span className="mono idx">{level.bonus ? '?-? /' : `${level.code} /`}</span>
        <h2>
          <span className="serif-italic">{level.name}</span>
        </h2>
      </header>
      <div className="level-meta">
        <div className="level-sub">
          {level.logos.map((n) => (
            <Logo key={n} name={n} className="logo-level" />
          ))}
          <span className="mono dim">{level.sub}</span>
        </div>
        {/* tablet/phone: collapsible pill on the same row as the subtitle */}
        <div className="powers-inline">
          <SuperPowers items={SUPERPOWERS[level.id]} />
        </div>
      </div>

      <div className="level-grid">
        <div className="level-main">
          <Dialogue speaker="RAHUL" portrait>
            {level.blurb}
            {level.id === 'lucky' && ` ${talents.tennis.blurb}`}
          </Dialogue>
          <LevelBody id={level.id} best={best} onRally={onRally} />
        </div>
        <aside className="level-side">
          <SuperPowers items={SUPERPOWERS[level.id]} />
        </aside>
      </div>

      <nav className="level-nav pixel">
        {prev ? <a href={`#/level/${prev.id}`}>◀ {prev.bonus ? '?-?' : prev.code}</a> : <span />}
        <a href="#/map">WORLD MAP</a>
        {next ? <a href={`#/level/${next.id}`}>{next.bonus ? 'BONUS ?-?' : next.code} ▶</a> : <a href="#/">TITLE ▶</a>}
      </nav>
    </main>
  );
}

function LevelBody({ id, best, onRally }: { id: LevelDef['id']; best: number; onRally: (r: number) => void }) {
  switch (id) {
    case 'undergrad': {
      const nmims = education.find((e) => e.school.includes('NMIMS'))!;
      return (
        <>
          <StageLabel hint="education">SAVE POINT</StageLabel>
          <EduEntry ed={nmims} />
          <div className="stage-row">
            <StageLabel hint="projects">ITEMS COLLECTED</StageLabel>
            <a className="gh-button pixel" href={contact.github} target="_blank" rel="noreferrer">
              GITHUB ↗
            </a>
          </div>
          <div className="card-grid">
            {projects
              .filter((p) => p.era === 'undergrad')
              .map((p, n) => (
                <ProjectCard key={p.title} p={p} n={n + 1} featured={n === 0} />
              ))}
          </div>
        </>
      );
    }
    case 'work':
      return (
        <>
          <StageLabel hint="experience">QUEST LOG</StageLabel>
          {experience
            .filter((j) => j.kind !== 'research')
            .map((j) => (
              <JobEntry key={j.org} job={j} />
            ))}
        </>
      );
    case 'startup':
      return <Medha />;
    case 'masters': {
      return (
        <>
          <StageLabel hint="research">CURRENT QUEST</StageLabel>
          {experience
            .filter((j) => j.kind === 'research')
            .map((j) => (
              <JobEntry key={j.org} job={j} />
            ))}
          <StageLabel hint="publications">SCROLLS FOUND</StageLabel>
          {publications.map((p) => (
            <PubEntry key={p.title} pub={p} />
          ))}
        </>
      );
    }
    case 'lucky':
      return (
        <>
          <StageLabel>MINIGAME · {talents.tennis.title.toUpperCase()}</StageLabel>
          <Tennis best={best} onRally={onRally} />

          <StageLabel hint="magazine">COLLECTIBLES · {magazine.name.toUpperCase()}</StageLabel>
          <p className="lede">{magazine.blurb}</p>
          <MagPlayer issues={magazine.issues} name={magazine.name} link={magazine.instagram} handle={magazine.handle} />

          <StageLabel hint="other">SIDE QUESTS</StageLabel>
          <Bullets items={extras} />

          <div className="credits">
            <p className="pixel credits-title">THANKS FOR PLAYING</p>
            <ContactLinks />
          </div>
        </>
      );
  }
}
