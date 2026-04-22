export type Trend = {
  name: string
  source: string
  url: string
  whyNow: string
  signal: string
  buildability: number
  heat: number
}

export const trends: Trend[] = [
  {
    name: 'AI coding agents for shipping MVPs fast',
    source: 'Product Hunt',
    url: 'https://www.producthunt.com/categories/ai-coding-agents',
    whyNow: 'Coding agents are being framed as the fastest path from idea to shipped product.',
    signal: 'Category page highlighted Cursor, Claude Code, Lovable, and Fixa.dev as leading tools 2 days ago.',
    buildability: 9,
    heat: 9,
  },
  {
    name: 'Agent-ready UI feedback and annotations',
    source: 'Hunted Space / Product Hunt',
    url: 'https://hunted.space/dashboard/agentation/launches/agentation',
    whyNow: 'Teams want structured context they can paste into coding agents instead of vague bug reports.',
    signal: 'Agentation launch page described a visual feedback tool purpose-built for AI agents 6 days ago.',
    buildability: 8,
    heat: 8,
  },
  {
    name: 'AI workflow automation with agent orchestration',
    source: 'Product Hunt + InfoWorld',
    url: 'https://www.producthunt.com/categories/ai-workflow-automation',
    whyNow: 'The conversation has shifted from single prompts to systems that own more of the workflow.',
    signal: 'Fresh Product Hunt category momentum plus InfoWorld coverage on best practices for agentic systems.',
    buildability: 7,
    heat: 8,
  },
  {
    name: 'Open-source self-improving agents',
    source: 'Kingy AI / GitHub ecosystem',
    url: 'https://kingy.ai/news/hermes-ai-agent-explained-self-improving-ai/',
    whyNow: 'Open-source agent repos are pulling in major GitHub attention fast.',
    signal: 'Hermes Agent reportedly crossed 22k GitHub stars in its first month and added 6.4k stars in one day.',
    buildability: 4,
    heat: 9,
  },
]

export const personas = ['Solo founder', 'Product designer', 'Student builder', 'Ops lead']

export const problemLibrary = [
  'I keep getting vague AI feature ideas that are too big to ship in one weekend.',
  'My team wants to try coding agents, but we do not know which launch angle is small enough to validate.',
  'We collect launch inspiration from Product Hunt and GitHub, then lose the thread before building.',
]
