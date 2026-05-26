import React, { useState } from 'react'
import './Insights.css'

const QUIZ_QUESTIONS = [
  {
    q: 'Your assignment deadline and project demo fall in the same week. What should you do first?',
    options: [
      'Work on whichever feels more interesting',
      'Break both into milestones, rank by deadline and effort, then schedule focus blocks',
      'Finish the project demo and ignore the assignment',
      'Wait until the previous day so the pressure is higher',
    ],
    correct: 1,
    exp: 'Engineering work gets easier when deadlines, effort, and milestones are visible. PM Vikas Tracker is built around that habit.',
  },
  {
    q: 'A subject attendance percentage drops below 75%. What is the best tracker response?',
    options: [
      'Hide it from the dashboard',
      'Mark it as low risk because one class will fix everything',
      'Show a warning and calculate how many classes must be attended next',
      'Delete the subject record',
    ],
    correct: 2,
    exp: 'The tracker should make academic risk obvious early, especially for attendance where small gaps become big problems quickly.',
  },
  {
    q: 'Which project view is best for an engineering student managing multiple builds?',
    options: [
      'A single paragraph note',
      'A Kanban board with Not Started, In Progress, and Completed columns',
      'A random list of ideas',
      'Only storing the final submission date',
    ],
    correct: 1,
    exp: 'Kanban makes project status scannable. It works well for robotics, web development, assignments, and team milestones.',
  },
  {
    q: 'What should a good productivity dashboard show first?',
    options: [
      'Only motivational quotes',
      'Attendance, pending assignments, active projects, and upcoming deadlines',
      'A blank page with a search bar',
      'Only completed tasks',
    ],
    correct: 1,
    exp: 'The first screen should answer: what is risky, what is due, what is active, and what needs attention next.',
  },
  {
    q: 'Which feature best supports consistent study momentum?',
    options: [
      'Pomodoro timer with streak tracking',
      'Removing all deadlines',
      'Only checking progress once per semester',
      'Keeping tasks outside the app',
    ],
    correct: 0,
    exp: 'Small daily focus sessions, streaks, and visible progress help a student keep momentum without needing a huge plan every day.',
  },
]

const TRACKER_MODULES = [
  { name: 'Attendance Tracker', domain: 'Academics', launched: 'Core Module', goal: 'Track attended and total classes', metric: 'Low warning below 75%', coverage: 'Monthly and semester views' },
  { name: 'Projects Tracker', domain: 'Engineering Builds', launched: 'Kanban Module', goal: 'Manage demos, robotics builds, and web projects', metric: 'Progress, priority, deadline', coverage: 'Milestones and team members' },
  { name: 'Assignments Tracker', domain: 'Deadlines', launched: 'Task Module', goal: 'Sort work by subject, due date, and status', metric: 'Overdue alerts', coverage: 'Filters and calendar view' },
  { name: 'Blog Section', domain: 'Reflection', launched: 'Writing Module', goal: 'Publish project notes and learning logs', metric: 'Tags, likes, comments', coverage: 'Public and private posts' },
  { name: 'Dashboard', domain: 'Student OS', launched: 'Overview Module', goal: 'Show what needs attention now', metric: 'Charts and weekly stats', coverage: 'Activity, quotes, streaks' },
  { name: 'Focus Tools', domain: 'Productivity', launched: 'Study Module', goal: 'Use Pomodoro, reminders, and AI planning', metric: 'Streak and focus sessions', coverage: 'Daily engineering workflow' },
]

const TOOLS = [
  { name: 'React', cat: 'Frontend', rating: 4 },
  { name: 'Next.js', cat: 'Full Stack', rating: 4 },
  { name: 'TypeScript', cat: 'Code Quality', rating: 4 },
  { name: 'Tailwind CSS', cat: 'UI Design', rating: 5 },
  { name: 'Prisma', cat: 'Database', rating: 4 },
  { name: 'Supabase', cat: 'Backend', rating: 4 },
  { name: 'Python', cat: 'Automation', rating: 4 },
  { name: 'SQL', cat: 'Data', rating: 4 },
  { name: 'GitHub', cat: 'Version Control', rating: 5 },
  { name: 'Figma', cat: 'Design', rating: 3 },
  { name: 'Arduino / ESP32', cat: 'Electronics', rating: 4 },
  { name: 'Notion', cat: 'Planning', rating: 5 },
]

export default function Insights() {
  const [tab, setTab] = useState('quiz')
  const [qIdx, setQIdx] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [answered, setAnswered] = useState([])

  function handleAnswer(i) {
    if (chosen !== null) return
    setChosen(i)
    const correct = i === QUIZ_QUESTIONS[qIdx].correct
    if (correct) setScore(s => s + 1)
    setAnswered(a => [...a, { q: qIdx, chosen: i, correct }])
  }

  function next() {
    if (qIdx < QUIZ_QUESTIONS.length - 1) {
      setQIdx(q => q + 1)
      setChosen(null)
    } else {
      setDone(true)
    }
  }

  function restart() {
    setQIdx(0); setChosen(null); setScore(0); setDone(false); setAnswered([])
  }

  const q = QUIZ_QUESTIONS[qIdx]
  const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100)

  return (
    <div className="insights-page">
      <div className="insights-header">
        <span className="insights-eyebrow">Interactive Hub</span>
        <h1 className="insights-title">Engineering Student Insights</h1>
        <p className="insights-sub">Explore the study habits, tracker modules, and tools behind the PM Vikas productivity system.</p>
      </div>

      <div className="tab-bar">
        {['quiz', 'schemes', 'tools'].map(t => (
          <button key={t} className={tab === t ? 'tab active' : 'tab'} onClick={() => setTab(t)}>
            {t === 'quiz' ? 'Tracker Quiz' : t === 'schemes' ? 'PM Vikas Modules' : 'Engineering Tools'}
          </button>
        ))}
      </div>

      {tab === 'quiz' && (
        <div className="quiz-container">
          {!done ? (
            <>
              <div className="quiz-progress-bar">
                <div style={{ width: `${(qIdx / QUIZ_QUESTIONS.length) * 100}%` }} />
              </div>
              <div className="quiz-meta">
                <span className="quiz-num">Question {qIdx + 1} of {QUIZ_QUESTIONS.length}</span>
                <span className="quiz-score-live">Score: {score}</span>
              </div>
              <div className="quiz-card">
                <h2 className="quiz-q">{q.q}</h2>
                <div className="quiz-options">
                  {q.options.map((opt, i) => {
                    let cls = 'quiz-opt'
                    if (chosen !== null) {
                      if (i === q.correct) cls += ' correct'
                      else if (i === chosen && chosen !== q.correct) cls += ' wrong'
                    }
                    return (
                      <button key={i} className={cls} onClick={() => handleAnswer(i)}>
                        <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                        <span>{opt}</span>
                      </button>
                    )
                  })}
                </div>
                {chosen !== null && (
                  <div className={`quiz-exp ${chosen === q.correct ? 'good' : 'bad'}`}>
                    <span className="exp-icon">{chosen === q.correct ? 'OK' : 'NO'}</span>
                    <span>{q.exp}</span>
                  </div>
                )}
                {chosen !== null && (
                  <button className="next-btn" onClick={next}>
                    {qIdx < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Results'}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="quiz-result">
              <div className="result-score">
                <div className="rs-circle">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="var(--border)" strokeWidth="6" />
                    <circle cx="50" cy="50" r="44" fill="none"
                      stroke={pct >= 80 ? 'var(--accent)' : pct >= 60 ? 'var(--gold)' : 'var(--red)'}
                      strokeWidth="6"
                      strokeDasharray={`${2.76 * pct} 276`}
                      strokeLinecap="round"
                      transform="rotate(-90 50 50)"
                      style={{ transition: 'stroke-dasharray 1s ease' }}
                    />
                  </svg>
                  <div className="rs-num">{score}/{QUIZ_QUESTIONS.length}</div>
                </div>
              </div>
              <h2 className="rs-title">
                {pct === 100 ? 'Perfect Score' : pct >= 80 ? 'Excellent' : pct >= 60 ? 'Good Effort' : 'Keep Learning'}
              </h2>
              <p className="rs-msg">
                {pct >= 80 ? 'You understand how an engineering student can use PM Vikas Tracker to stay organized.' : 'Review the explanations and try again to sharpen your student productivity workflow.'}
              </p>
              <div className="rs-breakdown">
                {QUIZ_QUESTIONS.map((qitem, i) => {
                  const ans = answered[i]
                  return (
                    <div key={i} className={`rs-row ${ans?.correct ? 'ok' : 'fail'}`}>
                      <span>{ans?.correct ? 'OK' : 'NO'}</span>
                      <span className="rs-q-text">{qitem.q.substring(0, 60)}...</span>
                    </div>
                  )
                })}
              </div>
              <button className="next-btn" onClick={restart}>Try Again</button>
            </div>
          )}
        </div>
      )}

      {tab === 'schemes' && (
        <div className="schemes-grid">
          {TRACKER_MODULES.map((s, i) => (
            <div key={i} className="scheme-card" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="scheme-domain">{s.domain}</div>
              <h3 className="scheme-name">{s.name}</h3>
              <div className="scheme-year">{s.launched}</div>
              <div className="scheme-rows">
                <div className="scheme-row"><span className="sr-label">Goal</span><span>{s.goal}</span></div>
                <div className="scheme-row"><span className="sr-label">Signal</span><span className="sr-val-accent">{s.metric}</span></div>
                <div className="scheme-row"><span className="sr-label">Coverage</span><span>{s.coverage}</span></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'tools' && (
        <div className="tools-section">
          <p className="tools-intro">A practical engineering-student stack for building the portfolio, PM Vikas Tracker, robotics projects, and learning logs.</p>
          <div className="tools-grid">
            {TOOLS.map((t, i) => (
              <div key={i} className="tool-card" style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="tool-head">
                  <span className="tool-name">{t.name}</span>
                  <span className="tool-cat">{t.cat}</span>
                </div>
                <div className="tool-stars">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className={j < t.rating ? 'star on' : 'star'}>*</span>
                  ))}
                </div>
                <div className="tool-bar">
                  <div style={{ width: `${(t.rating / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
