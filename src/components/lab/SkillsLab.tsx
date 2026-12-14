'use client';

import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ABOUT_TABS, COMPETENCIES } from '../../skills-about/content';
import { ABOUT, BOARD, REFLECTOR_HOST, SKILLS, throwLine } from '../../skills/plan';
import type { DeskPiece } from '../../pieces/desk/index';
import type { DeskLike, PropLike, ThingLike } from '../../skills/pictures';
import type { SkillsStage } from '../../skills/stage';
import { GATES, QUIET } from '../../config/gates';
import { HANDHELD } from '../../config/site';
import { STILLS } from '../../config/stills';
import type { Piece } from '../../world/piece';
import { pictured as asPicture, webgl } from '../../world/device';
import { WAYS, type StruckPiece, type Way } from '../../world/struck';
import { PieceView } from '../PieceView';
import { Room } from '../Room';
import { Still, kept } from '../Still';
import type { Hub, Whole } from '../../whole/hub';
import { Shell } from './Shell';
import styles from './SkillsLab.module.css';

const WAY_NAMES: Record<Way, string> = { shards: 'Shards', band: 'Band', flash: 'Flash' };
// The small pieces are mounted from this many screens away, so none is being built as the stream reaches it.
const REACH = 5;
// The thing at the left of each row of skills, top to bottom. The second row's is open: he turned down the screen
// with its back off on Nov 16 (no second computer part), and its place stays empty until he picks another.
// A row's name on two lines: the last word under the rest, and an "&" goes down with it.
const lines = (name: string): string[] => {
  const w = name.split(' '), cut = w[w.length - 2] === '&' ? w.length - 2 : w.length - 1;
  return cut > 0 ? [w.slice(0, cut).join(' '), w.slice(cut).join(' ')] : [name];
};
const THINGS = ['cpu', 'watch', 'palette'] as const;
// Where the desk's picture stands, where there is no WebGL for the live desk.
const DESK_STILL = kept('desk');
// How much of its host's height a row thing's picture is across: it is cut square round the host's middle.
const THING_SHARE = STILLS.cpu.keep.w / Number(new URLSearchParams(STILLS.cpu.route.split('?')[1]).get('size'));
const u = (n: number) => `calc(var(--u) * ${Number(n.toFixed(2))})`;
const at = (x: number, y: number, w?: number, h?: number): CSSProperties => ({ left: u(x), top: u(y), width: w === undefined ? undefined : u(w), height: h === undefined ? undefined : u(h) });

// The light behind him and the light the studio light throws, as the page draws them. It is drawn twice: under the
// stream, and again inside his own outline over the stream, which is how the stream is hidden behind him.
function Glow() {
  const P = ABOUT.portrait, G = ABOUT.glow, { lens, enter, along } = throwLine();
  const far = Math.hypot(enter[0] - lens[0], enter[1] - lens[1]) + ABOUT.beam.past;
  const bearing = (Math.atan2(along[0], -along[1]) * 180) / Math.PI, half = (Math.atan(ABOUT.beam.wide) * 180) / Math.PI;
  const where = `${u(lens[0])} ${u(lens[1])}`;
  // The light spreads from the lens as a wedge with soft sides.
  const wedge = `conic-gradient(from ${(bearing - half).toFixed(2)}deg at ${where}, transparent 0deg, rgb(0 0 0 / 0.16) ${(half * 0.16).toFixed(2)}deg, rgb(0 0 0 / 0.55) ${(half * 0.38).toFixed(2)}deg, #000 ${(half * 0.68).toFixed(2)}deg, #000 ${(half * 1.32).toFixed(2)}deg, rgb(0 0 0 / 0.55) ${(half * 1.62).toFixed(2)}deg, rgb(0 0 0 / 0.16) ${(half * 1.84).toFixed(2)}deg, transparent ${(half * 2).toFixed(2)}deg)`;
  return (
    <>
      <div className={styles.aura} data-part="aura" style={{ background: `radial-gradient(ellipse ${u(G.rx)} ${u(G.ry)} at ${u(P.x + P.w / 2)} ${u(P.y + P.h * G.at)}, color-mix(in srgb, var(--flame) 55%, transparent), color-mix(in srgb, var(--ember) 50%, transparent) 50%, transparent)` }} />
      <div
        className={styles.beam}
        data-part="beam"
        style={{
          background: `radial-gradient(circle ${u(far)} at ${where}, color-mix(in srgb, var(--hot) 62%, transparent), color-mix(in srgb, var(--flame) 40%, transparent) 20%, color-mix(in srgb, var(--ember) 36%, transparent) 65%, transparent)`,
          maskImage: wedge,
          WebkitMaskImage: wedge,
        }}
      />
    </>
  );
}

// Skills and About, built for real (BRIEF.md, Settled, "Skills and About, the first build"). The page only lays
// things out. The stream plans its route from where they are (src/stream/route-skills.ts) and brings each onto the
// page as its leading end reaches it (src/skills/stage.ts).
// The desk is the piece in src/pieces/desk, at whatever stage its parts have reached. The section's title is a word
// lying on the desk's floor, drawn by the desk: the heading in the page is for a screen reader, and is the title on a
// screen too narrow for the desk. Each row has its thing: the CPU, the opened pocket watch, and the palette and brush. The words are placeholders and his to write.
// ?way=band or flash opens it on that way of bringing the CPU to life, and ?ui=0 hides the label and the switch.
// Pressing a way while the stream is on the first row strikes the row again, so the three can be compared in place.
// On a page with more sections than this one (hub), it hands the hub its plan and the hub mounts the one stream.
export function SkillsLab({ hub }: { hub?: Hub }) {
  const id = useId().replace(/:/g, '');
  const page = useRef<HTMLElement>(null), board = useRef<HTMLDivElement>(null), skills = useRef<HTMLElement>(null), about = useRef<HTMLElement>(null);
  const stage = useRef<SkillsStage | null>(null);
  const pieces = useRef<{ things: (ThingLike | null)[]; reflector: PropLike | null; light: PropLike | null; desk: DeskLike | null }>({ things: [null, null, null], reflector: null, light: null, desk: null });
  const dark = useRef<HTMLImageElement>(null), bright = useRef<HTMLImageElement>(null), thingPics = useRef<(HTMLImageElement | null)[]>([null, null, null]);
  const faceLit = useRef<HTMLImageElement>(null), lampLit = useRef<HTMLImageElement>(null);
  const [ui, setUi] = useState(!hub);
  const [way, setWay] = useState<Way>('shards');
  const [tab, setTab] = useState(0);
  const [showing, setShowing] = useState(0);
  // Whether the screen is wide enough for the layout. Narrower, the page is a plain stand in with no stream, no
  // desk and no small pieces. Not known until the page is in a browser.
  const [wide, setWide] = useState<boolean | null>(null);
  // An iPad laid out wide: the desk, the rows' things and About's two things are pictures (HANDHELD.pictures).
  const [pics, setPics] = useState<readonly string[]>([]);
  const pictured = (name: string) => !!wide && pics.includes(name);
  const live = useRef({ way });
  live.current.way = way;

  useEffect(() => {
    const q = new URLSearchParams(location.search), asked = q.get('way') as Way | null;
    setUi(q.get('ui') !== '0' && !hub);
    if (asked && WAYS.includes(asked)) setWay(asked);
    const fits = matchMedia(`(min-width: ${BOARD.least}px)`), read = () => setWide(fits.matches);
    setPics(HANDHELD.pictures.filter(asPicture));
    read();
    fits.addEventListener('change', read);
    return () => fits.removeEventListener('change', read);
  }, []);

  useEffect(() => {
    if (!wide || !webgl() || !page.current || !board.current || !skills.current || !about.current) return;
    let alive = true, made: SkillsStage | null = null;
    void import('../../skills/stage').then(({ mountSkills }) => {
      if (!alive) return;
      made = mountSkills({ page: hub?.page() ?? page.current!, root: page.current!, board: board.current!, skills: skills.current!, about: about.current!, pieces: () => pieces.current, way: () => live.current.way }, hub?.skills(skills.current!));
      stage.current = made;
    });
    return () => { alive = false; stage.current = null; made?.dispose(); };
  }, [wide, hub]);

  // A screen of the gates (src/config/gates.ts), on the whole page: no stream is drawn in Skills, the desk is one
  // picture that the smelter's pour lights at its lamp, and each row's thing lights as the page reaches it
  // (src/skills/gate.ts). Not known until the page is in a browser, and never where there is no stream.
  const [gates, setGates] = useState(false);
  useEffect(() => {
    if (!hub) return;
    const narrow = matchMedia(GATES), is = () => setGates(narrow.matches && webgl());
    is();
    narrow.addEventListener('change', is);
    return () => narrow.removeEventListener('change', is);
  }, [hub]);
  useEffect(() => {
    const host = hub?.page(), told = (hub as Partial<Whole> | undefined)?.told?.();
    if (!gates || !host || !told || !skills.current) return;
    let alive = true, end: (() => void) | null = null;
    void import('../../skills/gate').then(({ mountSkillsGate }) => { if (alive && skills.current) end = mountSkillsGate(host, skills.current, told); });
    return () => { alive = false; end?.(); };
  }, [gates, hub]);

  // The pictures are driven by the stage as the live pieces are.
  const deskPictured = pictured('desk'), thingsPictured = THINGS.map((n) => pictured(n)).join(), propsPictured = pictured('reflector') || pictured('studio-light');
  useEffect(() => {
    if (!deskPictured && !thingsPictured.includes('true') && !propsPictured) return;
    let alive = true;
    void Promise.all([import('../../skills/pictures'), import('../../pieces/cpu/life'), import('../../pieces/watch/life'), import('../../pieces/palette/life')]).then(([made, ...lives]) => {
      if (!alive) return;
      if (deskPictured && dark.current && bright.current) pieces.current.desk = made.deskPictures(dark.current, bright.current);
      THINGS.forEach((name, i) => { const el = thingPics.current[i]; if (pictured(name) && el) pieces.current.things[i] = made.thingPicture(el, lives[i].LIFE); });
      if (pictured('reflector') && faceLit.current) pieces.current.reflector = made.propPictures(faceLit.current);
      if (pictured('studio-light') && lampLit.current) pieces.current.light = made.propPictures(lampLit.current);
    });
    return () => {
      alive = false;
      if (deskPictured) pieces.current.desk = null;
      THINGS.forEach((name, i) => { if (pictured(name)) pieces.current.things[i] = null; });
      if (pictured('reflector')) pieces.current.reflector = null;
      if (pictured('studio-light')) pieces.current.light = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deskPictured, thingsPictured, propsPictured]);

  const hold = (name: 'reflector' | 'light') => (p: Piece | null) => { pieces.current[name] = p as StruckPiece | null; };
  // One of About's two things as two pictures, the one with the stream on it over the one without.
  const pair = (dark: 'reflectorDark' | 'studioDark', lit: 'reflector' | 'studio', ref: typeof faceLit) => (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.propPicture} src={STILLS[dark].file} alt="" width={STILLS[dark].keep.w} height={STILLS[dark].keep.h} decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} className={styles.propPicture} data-lit="" src={STILLS[lit].file} alt="" width={STILLS[lit].keep.w} height={STILLS[lit].keep.h} decoding="async" />
    </>
  );
  const holdThing = (row: number) => (p: Piece | null) => { pieces.current.things[row] = p as StruckPiece | null; };
  const holdDesk = (p: Piece | null) => { pieces.current.desk = p as DeskPiece | null; };
  const pick = (i: number) => {
    if (i === tab) return;
    setTab(i);
    const el = document.getElementById(`${id}-tab-${i}`);
    if (stage.current && el) stage.current.tab(el, () => setShowing(i));
    else setShowing(i);
  };
  const step = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, n = ABOUT_TABS.length;
    const end = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (!by && end < 0) return;
    e.preventDefault();
    const next = end >= 0 ? end : (i + by + n) % n;
    pick(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  const T = ABOUT.words, P = ABOUT.portrait, K = SKILLS.thing;
  return (
    <Shell ref={page} className={styles.page} data-embed={hub ? '' : undefined}>
      {ui && (
        <header className={styles.head}>
          <p className={styles.label}>Study 25 · Skills and About</p>
          <h1 className={styles.heading}>Scroll down</h1>
          <p className={styles.note}>The desk's things are being made round by round. The words are placeholders.</p>
        </header>
      )}
      <div ref={board} className={styles.board}>
        <section ref={skills} className={styles.skills} aria-labelledby={`${id}-skills`} style={gates ? ({ '--quiet': QUIET.dim, '--quiet-ms': `${QUIET.ms}ms`, '--desk-ms': `${QUIET.desk}ms` } as CSSProperties) : undefined}>
          <h2 id={`${id}-skills`} className={`${styles.title} ${styles.heading2}`}>Skills</h2>
          {/* The place the desk stands in, behind the desk's own picture (src/components/Room.tsx). */}
          <Room live={!deskPictured} />
          {/* The desk as one picture, with the section's title on its floor, on a screen too narrow for the live desk. */}
          <Still name="desk" below className={styles.still} style={{ '--still-x': SKILLS.desk.x + SKILLS.desk.w / 2 + DESK_STILL.x, '--still-y': SKILLS.desk.y + DESK_STILL.y, '--still-w': DESK_STILL.w } as CSSProperties}>
            {/* On a screen of the gates the desk stands in the room's light alone until the pour strikes its lamp: that picture lies over the lit one and goes at the strike. */}
            {gates && <Still name="deskDark" below className={styles.unlit} />}
          </Still>
          <div className={styles.desk} data-part="desk" aria-hidden="true" style={at(SKILLS.desk.x, SKILLS.desk.y, SKILLS.desk.w, SKILLS.desk.h)}>
            {wide && !deskPictured && <PieceView name="desk" reach={REACH} early className={styles.piece} onPiece={holdDesk} />}
          </div>
          {deskPictured && (
            <div className={styles.pictures} aria-hidden="true" style={{ '--still-x': SKILLS.desk.x + SKILLS.desk.w / 2 + DESK_STILL.x, '--still-y': SKILLS.desk.y + DESK_STILL.y, '--still-w': DESK_STILL.w } as CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={dark} src={STILLS.deskDark.file} alt="" width={STILLS.deskDark.keep.w} height={STILLS.deskDark.keep.h} decoding="async" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={bright} src={STILLS.desk.file} alt="" width={STILLS.desk.keep.w} height={STILLS.desk.keep.h} decoding="async" />
            </div>
          )}
          <div className={styles.rows} style={{ marginLeft: u(SKILLS.rows.l), width: u(SKILLS.rows.r - SKILLS.rows.l), paddingTop: u(SKILLS.rows.t), paddingBottom: u(SKILLS.foot), '--thing': K.w, '--least': SKILLS.rows.least, '--meet': K.meet, '--wide': K.wide, '--host': K.host, '--rise': K.rise } as CSSProperties}>
            {COMPETENCIES.map((c, i) => (
              <article key={c.name} className={styles.row} data-part="row">
                <div className={styles.thing} aria-hidden="true">
                  {/* The thing as a picture, on a screen too narrow for the live one. */}
                  {THINGS[i] && <Still name={THINGS[i]!} below className={styles.thingStill} />}
                  {THINGS[i] && wide && (
                    <div className={styles.thingHost} data-part="thing" data-row={i} style={i ? ({ '--rise': 0 } as CSSProperties) : undefined}>
                      {pictured(THINGS[i]!) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img ref={(el) => { thingPics.current[i] = el; }} className={styles.thingPicture} src={STILLS[THINGS[i]!].file} alt="" width={STILLS[THINGS[i]!].keep.w} height={STILLS[THINGS[i]!].keep.h} decoding="async" style={{ '--share': THING_SHARE } as CSSProperties} />
                      ) : <PieceView name={THINGS[i]!} reach={REACH} early className={styles.piece} onPiece={holdThing(i)} />}
                    </div>
                  )}
                </div>
                <h3 className={styles.name} data-part="name">{lines(c.name).map((l, k) => <span key={l}>{k ? ' ' : ''}{l}</span>)}</h3>
                <dl className={styles.groups} data-part="lists">
                  {c.groups.map(([label, items]) => (
                    <div key={label} className={styles.group}>
                      <dt>{label}</dt>
                      <dd><span className={styles.items}>{items.map((item) => <span key={item} className={styles.item}>{item}</span>)}</span></dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section ref={about} className={styles.about} aria-labelledby={`${id}-about`} style={{ height: u(ABOUT.h) }}>
          <div className={styles.glow} aria-hidden="true"><Glow /></div>
          <div className={styles.prop} data-part="reflector" aria-hidden="true" style={{ '--reflector-host': REFLECTOR_HOST, width: 'var(--reflector-host)', height: 'var(--reflector-host)' } as CSSProperties}>
            {wide && (pictured('reflector') ? pair('reflectorDark', 'reflector', faceLit) : <PieceView name="reflector" reach={REACH} early className={styles.piece} onPiece={hold('reflector')} />)}
          </div>
          <div className={styles.prop} data-part="light" aria-hidden="true" style={{ width: u(ABOUT.light.host), height: u(ABOUT.light.host) }}>
            {wide && (pictured('studio-light') ? pair('studioDark', 'studio', lampLit) : <PieceView name="studio-light" reach={REACH} early className={styles.piece} onPiece={hold('light')} />)}
          </div>
          <div className={styles.cover} data-part="cover" aria-hidden="true" style={at(P.x, P.y, P.w, P.h * 1.02)}>
            <div className={styles.coverGlow} style={{ left: u(-P.x), top: u(-P.y), height: u(ABOUT.h) }}><Glow /></div>
          </div>
          <div className={styles.words} data-part="words" style={at(T.l, 0, T.w)}>
            <h2 id={`${id}-about`} className={styles.title} data-part="about-title" style={{ top: u(T.title) }}>About</h2>
            <div className={styles.tabs} role="tablist" aria-label="About" data-part="tabs" style={{ top: u(T.tabs) }}>
              {ABOUT_TABS.map((t, i) => (
                <button key={t.name} type="button" role="tab" id={`${id}-tab-${i}`} aria-selected={tab === i} aria-controls={`${id}-panel`} tabIndex={tab === i ? 0 : -1} className={styles.tab} onClick={() => pick(i)} onKeyDown={(e) => step(e, i)}>{t.name}</button>
              ))}
            </div>
            <div className={styles.panel} role="tabpanel" tabIndex={0} id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`} data-part="panel" data-swapping={showing !== tab} style={{ top: u(T.text) }}>
              {ABOUT_TABS[showing].text.map((part) => (
                <Fragment key={part.kicker}>
                  <h3 className={styles.kicker}>{part.kicker}</h3>
                  <p>{part.words}</p>
                </Fragment>
              ))}
            </div>
          </div>
          {/* Which file of his portrait a screen is sent. In the wide layout a screen that asks for more than 1600
              across is sent the cut at his photograph's own size, 2048 across; the board stops growing at
              BOARD.most, where he is 1480 wide. A narrower screen draws him 26rem wide at most and chooses between
              the two smaller files as it always has, so a phone held on its side is never sent the larger one. The
              picture element has no box of its own: his portrait is laid out as the section's own child. */}
          <picture style={{ display: 'contents' }}>
            <source media={`(min-width: ${BOARD.least}px)`} srcSet="/media/portrait-cut-960.webp 960w, /media/portrait-cut-1600.webp 1600w, /media/portrait-cut-2048.webp 2048w" sizes={`(min-width: ${BOARD.most}px) ${Math.ceil((P.w * BOARD.most) / BOARD.w)}px, 62vw`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/portrait-cut-1600.webp" srcSet="/media/portrait-cut-960.webp 960w, /media/portrait-cut-1600.webp 1600w" sizes="62vw" width={1600} height={1552} alt="Brandon Church" className={styles.portrait} data-part="portrait" style={at(P.x, P.y, P.w)} />
          </picture>
        </section>
      </div>

      {ui && (
        <div className={styles.switch}>
          <div className={styles.set} role="group" aria-label="How the CPU comes to life when the stream strikes it">
            <span className={styles.setName}>The CPU comes to life by</span>
            {WAYS.map((w) => <button key={w} type="button" className={styles.choice} aria-pressed={way === w} onClick={() => { setWay(w); live.current.way = w; stage.current?.again(); }}>{WAY_NAMES[w]}</button>)}
          </div>
        </div>
      )}
    </Shell>
  );
}
