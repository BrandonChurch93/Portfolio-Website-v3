// The words on the fuller draft of Skills and About. He rewrites the copy himself, so nothing here is drafted.
// Each skill set's name is his live site's (brandon-church-portfolio: app/data/competencies.js). He cut the fourth,
// Product Leadership, which the résumé and the accomplishments section say better. He cut the line
// under each name and the sentence beside it. The lists start from the Skills section of the résumé he shared on
// Nov 14, in its own words, and are cut to the big ones as he asked: which stay is Fable's first cut and his to
// change. The game development group is new, from what he has said of his game work, and his to correct.
// About's paragraphs are the live site's (app/components/AboutSection.jsx), kept as a placeholder until he writes
// the two tabs. Two claims in them are down for correction in BRIEF.md, Words: the years and the clients.

export interface Competency { name: string; groups: [label: string, items: string[]][] }

export const COMPETENCIES: Competency[] = [
  {
    name: 'AI Product Engineering',
    groups: [
      ['AI Engineering', ['Claude Code', 'Claude API', 'OpenAI API', 'RAG', 'AI Agents', 'Tool Use', 'Model Orchestration', 'LangGraph', 'MCP', 'Prompt Engineering']],
      ['AI Evaluation & Safety', ['LLM Evaluation', 'Eval Harnesses', 'LLM-as-Judge', 'Rubric Design', 'AI Red Teaming', 'Guardrails', 'Human-in-the-Loop Evaluation']],
    ],
  },
  {
    name: 'Full-Stack Engineering',
    groups: [
      ['Full Stack', ['React', 'TypeScript', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'SQL', 'Supabase', 'AWS', 'Docker', 'CI/CD', 'Playwright']],
      ['Game Development', ['Unreal Engine', 'Unity', 'C++', 'C#', 'Three.js', 'Blender']],
    ],
  },
  {
    name: 'Design Systems & Craft',
    groups: [
      ['Frontend & Design', ['Angular', 'Tailwind CSS', 'Design Systems', 'Design Tokens', 'GSAP', 'Figma', 'Prototyping in Code', 'UI/UX Design', 'User Research', 'Usability Testing']],
      ['Accessibility', ['WCAG 2.2', 'Section 508', 'ARIA', 'Screen Reader Testing', 'Auditing & Remediation']],
    ],
  },
];

// About's two tabs, in his words of Dec 8, which he has not locked: they are on the preview for him to see in
// place. Each paragraph has a short kicker over it, which is his too. Until then the tabs held four paragraphs of
// the live site's About as a placeholder.
export const ABOUT_TABS: { name: string; text: { kicker: string; words: string }[] }[] = [
  {
    name: 'How I work',
    text: [
      { kicker: 'My process', words: 'I’m the person you bring in when you want the best version of a product on the market. I get there through iteration: I build it, study it closely and rework whatever falls short, as many times as it takes. Nothing in the experience is left at good enough.' },
      { kicker: 'Working with AI', words: 'I’ve worked with AI since ChatGPT launched in 2022. I red-teamed models for both Anthropic and OpenAI, so I know exactly where they break and where they excel. At Perplexity I push frontier models as far as they will go, building the most ambitious products I can. Every idea starts with me, and it’s not done until I’m proud of it.' },
    ],
  },
  {
    name: 'Background',
    text: [
      { kicker: 'My experience', words: 'I’ve been building software for 11 years, for Fortune 500 companies, frontier AI companies and the federal government. I’ve been a director of user experience and engineering, founded my own studio and helped startups take off. At one of them, a colleague and I built the supply chain platform for USAID, where $43 billion in humanitarian goods a year is purchased, approved, shipped and tracked all the way into a warehouse.' },
      { kicker: 'What drives me', words: 'For as long as I can remember, I’ve wanted to improve the user experience of being human. I love science and technology equally. I’d be as happy building AI robots as I would building the software astronomers use to map the universe. I want to play a part in a better quality of life on Earth, whether that comes through healthcare, advanced transportation or an experience people remember. It’s the reason I put all the care I can into everything I build.' },
    ],
  },
];
