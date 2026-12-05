import { SCENE } from './plan';

// All the form and the scene behind it share. The form says that a key was typed or that the message went, the
// scene hears it. Neither knows the other's insides, and a scene that fails never costs the form its send.
// The page tells the frame one thing more for the scene: how much room to keep under the form's block.

export type Signal = 'typed' | 'sent';
type Listener = (what: Signal) => void;

const listeners = new Set<Listener>();

const say = (what: Signal): void => {
  for (const fn of listeners) {
    try {
      fn(what);
    } catch (e) {
      if (typeof reportError === 'function') reportError(e);
      else console.error(e);
    }
  }
};

// A key was typed in one of the form's fields. It may be called for every key: the scene thins them itself.
export const typed = (): void => say('typed');

// The message went.
export const sent = (): void => say('sent');

// How much more room the frame is asked to keep under the form's block on a narrow screen, where the block would
// hide what this picture has under it: a length for the stylesheet, a share of the window's width (./plan.ts).
export const UNDER = `${SCENE.under}vw`;

// Hears both. What it returns stops the hearing.
export const listen = (fn: Listener): (() => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
