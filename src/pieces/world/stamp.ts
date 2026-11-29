// The address of one of the world's files, with the name next.config.ts made from the file's own bytes. A new build
// asks again only for the files that changed, so a visitor who comes back after a build that left the world alone
// has it all already. Asked for this way, the live world's files are kept by the browser for good, and the hero's
// pictures keep the rule every picture has. A file the build did not find is asked for by the build's own name, as
// every one of them was before. This file imports nothing, so the hero as pictures reads it without the rest.
const STAMPS = JSON.parse(process.env.NEXT_PUBLIC_STAMPS ?? '{}') as Record<string, string>;

export const stamped = (path: string): string => `${path}?v=${STAMPS[path] ?? process.env.NEXT_PUBLIC_BUILD ?? 'dev'}`;
