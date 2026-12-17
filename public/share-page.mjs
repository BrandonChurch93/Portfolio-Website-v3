// Loaded on the first press, shared between the portfolio and the standalone film pages.
// No third-party script or embed. No network request to a social site until the visitor chooses one.
export function destinations(title, url, picture) {
  const link = encodeURIComponent(url), subject = encodeURIComponent(title);
  const both = subject + '%0A' + link;
  return [
    ['Email', 'mailto:?subject=' + subject + '&body=' + link],
    ['WhatsApp', 'https://wa.me/?text=' + link],
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + link],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + link],
    ['X', 'https://twitter.com/intent/tweet?url=' + link + '&text=' + subject],
    ['Bluesky', 'https://bsky.app/intent/compose?text=' + both],
    ['Threads', 'https://www.threads.com/intent/post?url=' + link + '&text=' + subject],
    ['Pinterest', 'https://www.pinterest.com/pin/create/button/?url=' + link + '&media=' + encodeURIComponent(picture) + '&description=' + subject],
    ['Telegram', 'https://t.me/share/url?url=' + link + '&text=' + subject],
    ['Reddit', 'https://www.reddit.com/submit?url=' + link + '&title=' + subject],
  ];
}

// Before launch, share the build the visitor is on, not the older site on the same domain.
// After the move, always use the canonical address. Never include settings, hashes or access parameters.
export function address(canonical, image, origin) {
  const live = canonical.origin === image.origin;
  const url = new URL(canonical.pathname, live ? canonical.origin : origin).href;
  // The public domain can already serve this build while pictures still point at the project host.
  const preview = !live && origin !== canonical.origin && origin !== image.origin;
  return { url, picture: new URL(image.pathname, url).href, preview };
}

// A shadow root isolates the controls from the individual films' button, link and player styles.
// Only this constant is HTML. Titles, URLs and image data from the page go through DOM properties.
const template = `
  <style>
    :host{all:initial}
    *{box-sizing:border-box}
    dialog{
      --line:#51331c;--accent:#e3a567;--copy:#f4ede5;--second:#cbbfb2;
      width:min(27.5rem,calc(100vw - 28px));max-width:none;max-height:calc(100vh - 28px);
      max-height:calc(100dvh - 28px);margin:auto;padding:0;overflow:auto;overscroll-behavior:contain;scroll-padding-top:58px;
      border:1px solid #84572f;border-radius:14px;color:var(--copy);
      background:linear-gradient(150deg,#1d120b 0%,#100a07 54%,#0e0806);
      box-shadow:0 20px 85px #000b,inset 0 1px #f8c08524;
      font:400 15px/1.45 var(--font-body,Inter,system-ui,sans-serif);
      color-scheme:dark;scrollbar-color:var(--line) transparent
    }
    dialog::backdrop{background:rgba(6,3,2,.79)}
    header,.link,.intro,button,a{display:flex;align-items:center}
    header{justify-content:space-between;padding:0 9px 0 22px;min-height:58px}
    h2{margin:0;color:var(--accent);font:500 13px/1.35 var(--font-mono,monospace);letter-spacing:.13em;text-transform:uppercase}
    section{padding:0 22px 18px}
    .intro{gap:15px;padding:0 0 20px}
    img{width:34%;aspect-ratio:1200/630;object-fit:cover;border-radius:5px;border:1px solid var(--line);flex:none}
    h3{margin:0;font:550 1.1em/1.33 var(--font-display,system-ui,sans-serif);letter-spacing:-.018em;overflow-wrap:anywhere;text-wrap:balance}
    button,a{font:inherit;cursor:pointer;min-height:46px;text-decoration:none;color:inherit}
    button{padding:0 14px;justify-content:center;gap:9px;border:1px solid var(--line);border-radius:6px;background:none}
    svg{display:block;flex:none;width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}
    #close{width:46px;padding:0;color:var(--second);border-color:transparent}
    .link{position:relative;gap:8px}
    input{font:inherit;font-size:16px;min-width:0;width:100%;height:46px;padding:0 11px;color:var(--second);background:#090504;border:1px solid var(--line);border-radius:6px;text-overflow:ellipsis}
    input:focus{text-overflow:clip}
    #copy{flex:none;color:#170b04;background:linear-gradient(#e8ad71,#ce8848);border-color:#ecb379;font-weight:600}
    #native{width:100%;color:var(--accent);margin-top:10px}
    #native[hidden]{display:none}
    nav{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;margin-top:15px}
    a{justify-content:space-between;gap:.3em;border-top:1px solid var(--line);padding:0 3px}
    a svg{width:14px;color:var(--accent)}
    p{margin:12px 0 0;color:var(--second);font-size:14px}
    p:empty{display:none}
    :is(a,button):hover{color:var(--accent);background:#e3a5670a}
    #copy:hover{background:#efb376;color:#170b04}
    :focus-visible{outline:2px solid #ffb866;outline-offset:2px}
    @media(max-width:380px){
      section{padding:0 14px 10px}header{padding-left:14px}.intro{gap:10px}
      nav{column-gap:15px}button{padding:0 10px}h3{font-size:1em}
    }
    @media(max-height:590px){
      header{position:sticky;top:0;z-index:1;min-height:48px;background:#1a100a}
      section{padding-bottom:10px}.intro{padding-bottom:12px}nav{margin-top:9px}a{min-height:44px}
    }
    @media(max-height:510px) and (min-width:550px){
      dialog{width:min(42rem,calc(100vw - 32px))}
      section{display:grid;grid-template-columns:1fr 1fr;gap:0 20px;padding-inline:14px}
      nav{grid-area:1 / 2;align-self:start;margin-top:0;column-gap:15px}
    }
    @media(max-width:305px){nav{column-gap:8px}a{padding:0;font-size:14px}#copy svg{display:none}}
    @media(forced-colors:active){button,a,input,#copy{border:1px solid ButtonText}}
  </style>
  <dialog aria-labelledby="heading" aria-describedby="subject">
    <header>
      <h2 id="heading">Share</h2>
      <button id="close" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M4 16 16 4"/></svg></button>
    </header>
    <section>
      <div>
        <div class="intro"><img alt=""><h3 id="subject"></h3></div>
        <div class="link">
          <input aria-label="Page link" readonly>
          <button id="copy" autofocus><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="10" height="11" rx="2"/><path d="M4 13H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1"/></svg><span>Copy link</span></button>
        </div>
        <button id="native" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 9v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 12V2m-4 4 4-4 4 4"/></svg>Messages &amp; apps</button>
        <p role="status"></p>
      </div>
      <nav aria-label="Share by"></nav>
    </section>
  </dialog>`;

export function open(button) {
  if (document.querySelector('[data-sharing]')) return;
  const content = (key) => document.querySelector('meta[property="og:' + key + '"]').content;
  const title = content('title');
  const canonical = new URL(content('url'));
  const image = new URL(content('image'));
  const { url, picture, preview } = address(canonical, image, location.origin);
  const host = document.createElement('div');
  host.dataset.sharing = '';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = template;
  const get = (selector) => root.querySelector(selector);
  const dialog = get('dialog'), input = get('input'), status = get('[role="status"]');
  const copy = get('#copy'), native = get('#native');
  const data = { title, url };
  input.value = url;
  input.onclick = () => input.select();
  get('#subject').textContent = title;
  // Use this build's picture, not the public site's previous version of it.
  get('img').src = image.pathname;
  get('img').onerror = () => get('img').remove();
  if (preview) status.textContent = 'Preview link. Sign-in may be required.';
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const select = () => {
    input.focus();
    input.select();
    input.setSelectionRange(0, url.length);
    status.textContent = 'Link selected. Use Copy, then paste it into your message.';
  };
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      get('#copy span').textContent = 'Copied';
      status.textContent = 'Link copied.';
      if (ios && native.hidden) {
        const messages = document.createElement('a');
        messages.href = 'sms:';
        messages.textContent = 'Open Messages';
        status.textContent = 'Link copied. Paste it in Messages.';
        status.append(messages);
      }
    } catch { select(); }
  };
  // The actual call stays inside the press. Dismissing the system sheet never copies or sends anything.
  let available = typeof navigator.share === 'function';
  try { if (available && navigator.canShare) available = navigator.canShare(data); } catch { available = false; }
  if (available) {
    native.hidden = false;
    native.onclick = async () => {
      try {
        await navigator.share(data);
        dialog.close();
      } catch (error) {
        if (error.name !== 'AbortError') status.textContent = 'Sharing is unavailable. Use Copy link instead.';
      }
    };
  } else if (/Android/i.test(navigator.userAgent)) {
    const sms = document.createElement('a');
    sms.textContent = 'Text message';
    sms.href = 'sms:?body=' + encodeURIComponent(url);
    native.after(sms);
  } else if (ios) {
    // A browser without a system share sheet cannot put a body in Apple's SMS link.
    // Only offer to open Messages after a successful copy, never choose a recipient.
    status.textContent += (preview ? ' ' : '') + 'For Messages, copy the link first.';
  }
  for (const [label, href] of destinations(title, url, picture)) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    if (href.startsWith('https:')) {
      a.rel = 'noopener noreferrer';
      a.target = '_blank';
    }
    a.insertAdjacentHTML('beforeend', '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9"/></svg>');
    get('nav').append(a);
  }
  const close = () => dialog.close();
  const html = document.documentElement, overflow = html.style.overflow;
  get('#close').onclick = close;
  dialog.onclick = (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
  };
  dialog.onclose = () => {
    html.style.overflow = overflow;
    removeEventListener('popstate', close);
    removeEventListener('pagehide', close);
    host.remove();
    if (button.isConnected) button.focus({ preventScroll: true });
  };
  document.body.append(host);
  try { dialog.showModal(); } catch (err) { host.remove(); throw err; }
  html.style.overflow = 'hidden';
  addEventListener('popstate', close);
  addEventListener('pagehide', close);
}
