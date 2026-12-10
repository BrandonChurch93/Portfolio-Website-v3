// What Contact says and where its buttons go. The words are his: two he gave on Dec 10, 2026 (the first button
// and the line for a message that fails), the rest he read then and keeps as they stand. The Calendly page and the
// address are his live site's own, on his word (BRIEF.md, Settled, "Contact, the first build").
import { RESUME } from './resume-link';

const ADDRESS = 'brandonleochurch@gmail.com';

export const contact = {
  title: 'Contact',
  calendly: { label: 'Book a call', href: 'https://calendly.com/modernsoftworks' },
  // `said` and `unsaid` are what a screen reader hears when the address was copied and when it could not be.
  email: { label: 'Copy my email', copied: 'Copied', address: ADDRESS, said: 'Email address copied', unsaid: 'It could not be copied here. A new email to me is opening instead.' },
  rule: 'or send a message',
  form: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending',
    sent: ['Message sent', 'I’ll get back to you within 24 hours.'] as [string, string],
    failed: 'That didn’t send. Copy my email above and write to me directly.',
    // What a field says when the form is sent with it empty or wrong. Kept by him as they stand.
    wrong: { name: 'Add your name', email: 'Add an email I can reply to', message: 'Write a message' },
    again: 'Send another',
    // His live site's form goes through FormSubmit, which mails what is posted to the address at the end of this.
    endpoint: `https://formsubmit.co/ajax/${ADDRESS}`,
    // Where the form posts itself with scripts off: without it a send put the message in the page's address.
    plain: `https://formsubmit.co/${ADDRESS}`,
    subject: 'New Portfolio Contact!',
  },
  based: 'Boise, Idaho · Mountain Time',
  foot: {
    line: 'Designed and built by Brandon Church',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/brandon-church-ms' },
      { label: 'GitHub', href: 'https://github.com/BrandonChurch93' },
      { label: 'Resume', href: RESUME },
    ],
  },
} as const;
