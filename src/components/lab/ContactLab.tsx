'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { BOARD, CONTACT, PAD } from '../../contact/board';
import { send } from '../../contact/send';
import type { ContactStage } from '../../contact/stage';
import { contact } from '../../content/contact';
import type { PadPiece } from '../../pieces/pad/index';
import { webgl } from '../../world/device';
import type { Piece } from '../../world/piece';
import { MetalButton } from '../MetalButton';
import { PieceView } from '../PieceView';
import { Plate } from '../Plate';
import type { Hub } from '../../whole/hub';
import { Shell } from './Shell';
import { Still, kept } from '../Still';
import styles from './ContactLab.module.css';

// The pad is mounted from this many screens away, so it is not being built as the stream reaches it.
const REACH = 5;
const u = (n: number) => `calc(var(--u) * ${Number(n.toFixed(2))})`;
const P = CONTACT.plate;
const FIELDS = ['name', 'email', 'message'] as const;
type Field = (typeof FIELDS)[number];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Where the pad's picture stands, where there is no WebGL for the live pad.
const PAD_STILL = kept('pad');
// On Contact's own page: the longest the making of the live pad waits for the page to be idle, in milliseconds,
// once the page has been drawn with the pad's picture in it.
const WAKE_MS = 1200;
// And the longest the live pad is lit as its picture is, in milliseconds, where the picture's going is not heard:
// the stylesheet cuts the picture 600 after the pad begins to come (ContactLab.module.css, data-alone).
const LIT_MS = 2500;

// Contact, built for real (BRIEF.md, Settled, "Contact, the first build"). The page only lays things out: the
// title, the one plate that holds everything, the launch pad (src/pieces/pad) and a plain footer. The stream plans
// its route from where they are (src/stream/route-contact.ts), and what its landing sets going is in
// src/contact/stage.ts: the plate woken by its band, the stone lit from its rim in, the rocket launched.
// The plate is one of the cards' family, asleep as the same blank. Its words and its form are in the page, over it,
// so they are always there for a screen reader. The words are stand ins and his to write.
// ?wake=0.45 holds the plate's band that far across, and ?ui=0 hides the label.
// On a page with more sections than this one (hub), it hands the hub its plan and the hub mounts the one stream.
// alone: the page Contact has to itself (number 175 of the review of Nov 28, src/components/ContactPage.tsx). It
// is first the page a browser with no WebGL is shown, with the lit plate: the title and the form are there to use
// at once, over the pad's kept picture. Nothing of the 3D is asked for until that page stands whole on the screen
// and is idle: only then are the pad and the stage made (armed), and the live pad takes its picture's place,
// standing as the picture has it (ContactLab.module.css, data-alone). The title is the page's own heading there.
// Off on the home page, where nothing of this runs.
export function ContactLab({ hub, alone }: { hub?: Hub; alone?: boolean }) {
  const id = useId().replace(/:/g, '');
  const page = useRef<HTMLElement>(null), board = useRef<HTMLDivElement>(null), section = useRef<HTMLElement>(null), form = useRef<HTMLFormElement>(null);
  const pad = useRef<PadPiece | null>(null);
  // Alone: what is listening for the pad's picture to have gone, to be let go.
  const lit = useRef<(() => void) | null>(null);
  const [ui, setUi] = useState(!hub);
  // Whether the screen is wide enough for the layout. Narrower, the page is one column: the plate in plain paint,
  // and the pad under it, live, with the stream falling beside the plate onto its stone.
  const [wide, setWide] = useState<boolean | null>(null);
  const [live, setLive] = useState(false);
  // Alone: whether the pad and the stage may be made yet.
  const [armed, setArmed] = useState(false);
  const [copied, setCopied] = useState<'' | 'yes' | 'no'>('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  // The fields the form was sent with empty or wrong. The plate says so itself, in place of the browser's bubble.
  const [wrong, setWrong] = useState<Partial<Record<Field, boolean>>>({});
  const sentAt = useRef<HTMLDivElement>(null), was = useRef(state);

  useEffect(() => {
    setUi(new URLSearchParams(location.search).get('ui') !== '0' && !hub);
    const fits = matchMedia(`(min-width: ${BOARD.least}px)`), read = () => setWide(fits.matches);
    read();
    fits.addEventListener('change', read);
    return () => fits.removeEventListener('change', read);
  }, []);

  // Alone: the pad and the stage wait for the page. The picture has come (or has failed, and is not waited for).
  // Every plate on the screen is lit, or plain where it could not be: the section's plate and its three buttons,
  // whose words are not drawn until they are (src/components/Plate.tsx says which on each). Two frames have been
  // drawn since, so the page stands on the screen whole, with its form. And the page is idle, or WAKE_MS have gone
  // by. A browser with no word for idle goes on at once.
  useEffect(() => {
    if (!alone || armed || wide === null || !webgl()) return;
    const here = section.current;
    const picture = here?.querySelector<HTMLImageElement>('[data-part="still"] img') ?? null;
    let frame = 0, idle = 0, timer = 0, gone = false, begun = false;
    const arm = () => { if (!gone) setArmed(true); };
    const unlit = () => !!here && [...here.querySelectorAll('[data-finish][data-state="loading"]')].some((p) => {
      const r = p.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    });
    const stands = () => {
      if (begun || gone || (picture && !picture.complete) || unlit()) return;
      begun = true;
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (typeof requestIdleCallback === 'function') idle = requestIdleCallback(arm, { timeout: WAKE_MS });
          else timer = window.setTimeout(arm, 0);
        });
      });
    };
    const lit = new MutationObserver(stands);
    if (here) lit.observe(here, { subtree: true, attributes: true, attributeFilter: ['data-state'] });
    picture?.addEventListener('load', stands);
    picture?.addEventListener('error', stands);
    stands();
    return () => {
      gone = true;
      lit.disconnect();
      cancelAnimationFrame(frame);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(timer);
      picture?.removeEventListener('load', stands);
      picture?.removeEventListener('error', stands);
    };
  }, [alone, armed, wide]);

  useEffect(() => {
    if (wide === null || (alone && !armed) || !webgl() || !page.current || !board.current || !section.current) return;
    let made: ContactStage | null = null, gone = false;
    void import('../../contact/stage').then(({ mountContact }) => {
      if (gone) return;
      made = mountContact({ page: hub?.page() ?? page.current!, board: board.current!, contact: section.current!, pad: () => pad.current }, hub?.contact(section.current!));
    });
    return () => { gone = true; made?.dispose(); };
  }, [wide, hub, alone, armed]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(''), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  // It says Copied only when the address is on the clipboard. Where the browser will not allow that, a letter to
  // him is opened in the visitor's own mail, which is what the address was wanted for.
  const copy = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(contact.email.address);
    } catch {
      const t = document.createElement('textarea');
      t.value = contact.email.address;
      t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t);
      t.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      t.remove();
    }
    setCopied(ok ? 'yes' : 'no');
    if (!ok) location.href = `mailto:${contact.email.address}`;
  };

  // Focus goes with what replaced the thing it was on: to the confirmation when the form has gone, and back to the
  // first field when the form is asked for again.
  useEffect(() => {
    if (state === 'sent') sentAt.current?.focus({ preventScroll: true });
    else if (was.current === 'sent') form.current?.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true });
    was.current = state;
  }, [state]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const el = e.currentTarget, data = new FormData(el), said = (k: Field) => String(data.get(k) ?? '').trim();
    const bad = { name: !said('name'), email: !EMAIL.test(said('email')), message: !said('message') };
    setWrong(bad);
    const first = FIELDS.find((k) => bad[k]);
    if (first) { el.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState('sending');
    const ok = await send(el);
    if (ok) form.current?.reset();
    setState(ok ? 'sent' : 'failed');
  };
  const typed = (e: FormEvent<HTMLFormElement>) => {
    const k = (e.target as HTMLInputElement).name as Field;
    if (wrong[k]) setWrong((w) => ({ ...w, [k]: false }));
  };

  // Alone, the pad stands as its picture has it from its first frame: the stone lit, the rocket on its table, what
  // broke away where the picture has it, and lit from where the picture is lit from. It is lit so until the
  // picture has gone (the stylesheet cuts it once the pad is whole over it, and says when it has), and then its light goes to the page's
  // lamp. No stream falls on this page, so the pad is told of none, as the picture's pad was told of none: the
  // stage says one is on the stone wherever none runs, for the home page, which draws it standing there
  // (src/contact/stage.ts), and here that word is not passed on.
  const made = (p: Piece | null) => {
    const own = p as PadPiece | null;
    lit.current?.();
    if (alone && own) {
      own.setFill(1);
      own.setLaunch(0);
      own.fromStill();
      pad.current = Object.assign(Object.create(own) as PadPiece, { setStream: () => undefined });
      const picture = section.current?.querySelector('[data-part="still"]') ?? null;
      const gone = (e: Event) => { if (e.target === picture && (e as TransitionEvent).propertyName === 'visibility') go(); };
      const go = () => { lit.current?.(); own.toLamp(); };
      const late = window.setTimeout(go, LIT_MS);
      picture?.addEventListener('transitionend', gone);
      lit.current = () => { lit.current = null; clearTimeout(late); picture?.removeEventListener('transitionend', gone); };
    } else pad.current = own;
    setLive(!!p);
  };
  const Title = alone ? 'h1' : 'h2';

  const F = contact.form;
  const cap = (k: Field) => <span className={styles.cap}><span>{F[k]}</span><em>{wrong[k] ? F.wrong[k] : ''}</em></span>;
  return (
    <Shell ref={page} className={styles.page} data-wide={wide ?? undefined} data-embed={hub ? '' : undefined} data-alone={alone ? '' : undefined}>
      {ui && (
        <div className={styles.head}>
          <p className={styles.label}>Study 28 · Contact</p>
          <p className={styles.note}>Scroll. The stream falls to the stone, the plate wakes, the stone lights from its rim in, and the rocket goes. The hero, the navigation and the footer&rsquo;s design are not here yet, and the words are stand ins.</p>
        </div>
      )}
      <div ref={board} className={styles.board} data-live={live || undefined}>
        <section ref={section} id="contact" className={styles.contact} aria-labelledby={`${id}-title`} style={{ height: u(CONTACT.h) }}>
          <div className={styles.pad} data-part="pad" style={{ left: u(PAD.l), width: u(PAD.w), '--foot': PAD.b } as CSSProperties}>
            {wide !== null && (!alone || armed) && <PieceView name="pad" reach={REACH} early={alone ? 'quiet' : true} className={styles.piece} onPiece={made} />}
          </div>
          <Title id={`${id}-title`} className={styles.title} data-part="title" style={{ left: u(CONTACT.title.l), top: u(CONTACT.title.t), fontSize: u(CONTACT.title.size) }}>{contact.title}</Title>
          <div className={styles.plate} data-part="plate" data-plate-area="" style={{ left: u(P.l), top: u(P.t), width: u(P.w), height: u(P.h) }}>
            {wide && <Plate finish="card" kind="card" card={{ aspect: P.w / P.h, edge: 'deep', plain: true }} tilt={false} className={styles.metal} />}
            <div className={styles.content} data-part="content" style={{ padding: u(P.pad) }}>
              <div className={styles.actions}>
                <MetalButton label={contact.calendly.label} href={contact.calendly.href} className={styles.book} />
                <MetalButton label={copied === 'yes' ? contact.email.copied : contact.email.label} variant="accent" onClick={copy} className={styles.copy} />
                <span className="visually-hidden" role="status">{copied === 'yes' ? contact.email.said : copied === 'no' ? contact.email.unsaid : ''}</span>
              </div>
              {state !== 'sent' && <p className={styles.rule}><span>{contact.rule}</span></p>}
              {state === 'sent' ? (
                <div ref={sentAt} tabIndex={-1} className={styles.sent} role="status">
                  <p className={styles.sentHead}>{F.sent[0]}</p>
                  <p className={styles.sentBody}>{F.sent[1]}</p>
                  <button type="button" className={styles.again} onClick={() => setState('idle')}>{F.again}</button>
                </div>
              ) : (
                <form ref={form} className={styles.form} method="post" action={F.plain} onSubmit={submit} onInput={typed} noValidate aria-busy={state === 'sending'}>
                  <input type="text" name="_honey" className={styles.honey} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <div className={styles.pair}>
                    <label className={styles.field}>
                      {cap('name')}
                      <input name="name" type="text" required maxLength={100} autoComplete="name" aria-invalid={wrong.name || undefined} />
                    </label>
                    <label className={styles.field}>
                      {cap('email')}
                      <input name="email" type="email" required maxLength={254} autoComplete="email" aria-invalid={wrong.email || undefined} />
                    </label>
                  </div>
                  <label className={`${styles.field} ${styles.message}`}>
                    {cap('message')}
                    <textarea name="message" required rows={4} maxLength={5000} aria-invalid={wrong.message || undefined} />
                  </label>
                  <MetalButton label={state === 'sending' ? F.sending : F.send} variant="accent" submit disabled={state === 'sending'} className={styles.send} />
                  <span className="visually-hidden" role="alert">{state === 'failed' ? F.failed : ''}</span>
                </form>
              )}
              {/* A message that did not send says so where his city stands, so nothing on the plate moves. */}
              <p className={styles.based} data-failed={state === 'failed' || undefined} aria-hidden={state === 'failed' || undefined}>{state === 'failed' ? F.failed : contact.based}</p>
            </div>
          </div>
          <Still name="pad" below={!alone} shown={alone} className={styles.still} style={{ '--still-x': PAD.l + PAD.w / 2 + PAD_STILL.x, '--still-y': PAD.b - PAD_STILL.tall + PAD_STILL.y, '--still-w': PAD_STILL.w } as CSSProperties} />
        </section>
        {/* On the whole page the site's own foot stands under the page (SiteFoot). Alone, this page keeps a plain one. */}
        {!hub && (
          <footer className={styles.foot} style={{ height: u(CONTACT.foot) }}>
            <p>{contact.foot.line} · © {new Date().getFullYear()}</p>
            <ul>
              {contact.foot.links.filter((l) => !('held' in l)).map((l) => <li key={l.label}><a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}>{l.label}</a></li>)}
            </ul>
          </footer>
        )}
      </div>
    </Shell>
  );
}
