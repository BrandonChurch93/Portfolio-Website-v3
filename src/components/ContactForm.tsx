'use client';

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { CONTACT } from '../contact/board';
import { send } from '../contact/send';
import { contact } from '../content/contact';
import { MetalButton } from './MetalButton';
import { Plate } from './Plate';
import styles from './ContactForm.module.css';

const u = (n: number) => `calc(var(--u) * ${Number(n.toFixed(2))})`;
const P = CONTACT.plate;
const FIELDS = ['name', 'email', 'message'] as const;
type Field = (typeof FIELDS)[number];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Props {
  // Where it stands, which is the page's to say: the page's own class for it, and its place.
  className?: string;
  style?: CSSProperties;
  // The plate itself is drawn under the words, as a card's plate with no picture (./Plate.tsx): a wide screen's.
  // Under 1100 px the stylesheet paints it.
  metal: boolean;
  // The words and the form are there to use from the start, as on the page Contact has to itself. Without it they
  // wait behind the plate's band until the stream's landing wakes it (src/contact/stage.ts), as on the home page.
  awake?: boolean;
  // What a page is told, where it asks: of every change a visitor makes to the name, the address or the message
  // (once for each, and never for the honey field), and once when a message has gone, after the plate says so.
  // The home page asks for neither.
  onTyped?: () => void;
  onSent?: () => void;
}

// The contact form, as one part (lifted whole out of src/components/lab/ContactLab.tsx on Dec 4, so that any page can
// stand the same form): the plate, and on it Book on Calendly, Copy my email, the rule, the three fields, Send
// message, what it says once a message has gone, and his city. The home page's Contact and the page Contact has to
// itself draw this one. A page says where it stands and whether it is awake; what it is, how large it is
// (CONTACT.plate in src/contact/board.ts, in the board's unit --u, which the page sets), what it posts
// (src/contact/send.ts) and how it looks (ContactForm.module.css) are here.
// The plate is one of the cards' family. Its words and its form are in the page, over it, so they are always there
// for a screen reader. What the stream's landing sets going (src/contact/stage.ts) finds the plate and its content
// by their data-part, and the plate renderer finds it by data-plate-area.
export function ContactForm({ className, style, metal, awake, onTyped, onSent }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [copied, setCopied] = useState<'' | 'yes' | 'no'>('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  // The fields the form was sent with empty or wrong. The plate says so itself, in place of the browser's bubble.
  const [wrong, setWrong] = useState<Partial<Record<Field, boolean>>>({});
  const sentAt = useRef<HTMLDivElement>(null), was = useRef(state);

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
  // first field when the form is asked for again. A page that asked is told of a message gone here, once for each:
  // this runs when the state turns, and not again when the page hands in another function.
  useEffect(() => {
    if (state === 'sent') { sentAt.current?.focus({ preventScroll: true }); onSent?.(); }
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
    if (FIELDS.includes(k)) onTyped?.();
  };

  const F = contact.form;
  const cap = (k: Field) => <span className={styles.cap}><span>{F[k]}</span><em>{wrong[k] ? F.wrong[k] : ''}</em></span>;
  return (
    <div className={className ? `${styles.plate} ${className}` : styles.plate} data-part="plate" data-plate-area="" style={{ ...style, width: u(P.w), height: u(P.h) }}>
      {metal && <Plate finish="card" kind="card" card={{ aspect: P.w / P.h, edge: 'deep', plain: true }} tilt={false} className={styles.metal} />}
      <div className={awake ? `${styles.content} ${styles.awake}` : styles.content} data-part="content" style={{ padding: u(P.pad) }}>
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
        <p className={styles.based} data-failed={state === 'failed' || undefined} aria-hidden={state === 'failed' || undefined}>{state === 'failed' ? <span>{F.failed}</span> : contact.based}</p>
      </div>
    </div>
  );
}
