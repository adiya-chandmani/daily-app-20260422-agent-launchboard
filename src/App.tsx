import { useMemo, useState } from 'react'
import { personas, problemLibrary, trends, type Trend } from './data'

type Plan = {
  score: number
  goal: string
  features: string[]
  cuts: string[]
  launchChecklist: string[]
}

const buildPlan = (trend: Trend, persona: string, problem: string): Plan => {
  const score = trend.heat * 6 + trend.buildability * 4
  const subject = trend.name.toLowerCase()

  return {
    score,
    goal: `Help a ${persona.toLowerCase()} turn ${subject} into a one-day MVP that solves: ${problem}`,
    features: [
      `Trend brief that explains why ${trend.name} is hot right now in plain language.`,
      `Scope generator that turns the user's problem into a goal, 3 core features, and explicit cuts.`,
      'Launch checklist with README-style run, test, and validation steps for shipping this week.',
    ],
    cuts: [
      'No live scraping, social logins, or third-party API integrations in v1.',
      'No multi-user collaboration or saved accounts.',
      'No autonomous code generation, only a scoped product brief and launch plan.',
    ],
    launchChecklist: [
      'Pick one audience and one painful workflow.',
      'Validate the generated scope against a one-day build budget.',
      'Ship a landing page or MVP and collect five real user reactions.',
    ],
  }
}

export default function App() {
  const [selectedTrend, setSelectedTrend] = useState<Trend>(trends[0])
  const [persona, setPersona] = useState(personas[0])
  const [problem, setProblem] = useState(problemLibrary[0])

  const plan = useMemo(() => buildPlan(selectedTrend, persona, problem), [selectedTrend, persona, problem])

  return (
    <main className="app-shell">
      <section className="hero card">
        <p className="eyebrow">Daily App Builder · April 22, 2026</p>
        <h1>Agent Launchboard</h1>
        <p className="lede">
          A tiny decision tool for the loudest buildable trend I found today: AI coding agents and agent-ready workflows.
        </p>
      </section>

      <section className="grid two-up">
        <div className="card">
          <h2>Why this trend won</h2>
          <ul className="bullet-list">
            <li>Strong cross-source signal from Product Hunt, GitHub-adjacent coverage, blogs, and Reddit snippets.</li>
            <li>Small enough to build a useful helper in one day, unlike a full agent platform.</li>
            <li>Directly aligned with founders trying to ship faster this week, not someday.</li>
          </ul>
        </div>
        <div className="card accent">
          <h2>Real viral shortlist</h2>
          <p className="small">Filtered for recency, cross-source mentions, and one-day buildability.</p>
          <div className="shortlist">
            {trends.map((trend) => (
              <button
                key={trend.name}
                className={trend.name === selectedTrend.name ? 'trend active' : 'trend'}
                onClick={() => setSelectedTrend(trend)}
              >
                <strong>{trend.name}</strong>
                <span>{trend.source}</span>
                <span>Heat {trend.heat}/10 · Buildability {trend.buildability}/10</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid two-up">
        <div className="card">
          <h2>Configure your MVP</h2>
          <label>
            Persona
            <select value={persona} onChange={(event) => setPersona(event.target.value)}>
              {personas.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            Problem
            <textarea value={problem} onChange={(event) => setProblem(event.target.value)} rows={6} />
          </label>
          <a href={selectedTrend.url} target="_blank" rel="noreferrer" className="source-link">
            Source: {selectedTrend.source}
          </a>
        </div>

        <div className="card">
          <h2>Trend brief</h2>
          <p><strong>{selectedTrend.name}</strong></p>
          <p>{selectedTrend.whyNow}</p>
          <p className="small">Signal: {selectedTrend.signal}</p>
          <p className="score">Launch score: {plan.score}/100</p>
        </div>
      </section>

      <section className="card">
        <h2>Generated one-day plan</h2>
        <div className="plan-grid">
          <article>
            <h3>Goal</h3>
            <p>{plan.goal}</p>
          </article>
          <article>
            <h3>3 core features</h3>
            <ul className="bullet-list">
              {plan.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Scope cuts</h3>
            <ul className="bullet-list">
              {plan.cuts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Launch checklist</h3>
            <ul className="bullet-list">
              {plan.launchChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  )
}
