import { useMemo, useState } from 'react'
import { intro, sides, significance, map, people, monuments, gallery, quiz } from './data.js'

function Intro() {
  return (
    <section className="card">
      <h2>{intro.title}</h2>
      <figure className="hero">
        <img src={intro.hero} alt={intro.heroCaption} loading="lazy" />
        <figcaption>{intro.heroCaption}</figcaption>
      </figure>
      {intro.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      <h3>Гол баримтууд</h3>
      <table className="facts-table">
        <tbody>
          {intro.facts.map((f) => (
            <tr key={f.k}>
              <th>{f.k}</th>
              <td>{f.v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Үйл явдлын дараалал</h3>
      <ul className="timeline">
        {intro.timeline.map((t) => (
          <li key={t.date}>
            <span className="date">{t.date}</span>
            <span className="event">{t.event}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Sides() {
  return (
    <section className="card">
      <h2>Оролцогч улсуудын байр суурь</h2>
      <div className="sides">
        {sides.map((s) => (
          <article key={s.country} className={'side ' + (s.side === 'Холбоотон' ? 'ally' : s.side === 'Эсрэг тал' ? 'enemy' : 'neutral')}>
            <div className="side-head">
              <span className="flag">{s.flag}</span>
              <div>
                <h3>{s.country}</h3>
                <span className="side-tag">{s.side}</span>
              </div>
            </div>
            <div className="stance">{s.stance}</div>
            <p>{s.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Significance() {
  return (
    <section className="card">
      <h2>Дайны ач холбогдол</h2>
      <p>{significance.intro}</p>
      <div className="significance">
        {significance.items.map((it) => (
          <article key={it.title} className="sig-item">
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function MapSection() {
  return (
    <section className="card">
      <h2>Газрын зураг — Халхын голын байршил</h2>
      <figure className="hero">
        <img src={map.img} alt={map.caption} loading="lazy" />
        <figcaption>{map.caption}</figcaption>
      </figure>
      <p>{map.description}</p>
    </section>
  )
}

function Monuments() {
  return (
    <section className="card">
      <h2>Хөшөө, дурсгалт газрууд</h2>
      <div className="gallery monuments">
        {monuments.map((m) => (
          <figure key={m.src}>
            <img src={m.src} alt={m.title} loading="lazy" />
            <figcaption>
              <strong>{m.title}</strong>
              <br />
              {m.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function People() {
  return (
    <section className="card">
      <h2>Оролцсон гол хүмүүс</h2>
      <div className="people">
        {people.map((p) => (
          <article key={p.name} className="person">
            <div className="avatar">
              {p.img ? (
                <img src={p.img} alt={p.name} loading="lazy" />
              ) : (
                <div className="avatar-placeholder">{p.name.charAt(0)}</div>
              )}
            </div>
            <h3>{p.name}</h3>
            <div className="role">{p.role}</div>
            <p>{p.bio}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="card">
      <h2>Зургийн цомог</h2>
      <div className="gallery">
        {gallery.map((g) => (
          <figure key={g.src}>
            <img src={g.src} alt={g.caption} loading="lazy" />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Quiz() {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = useMemo(
    () => quiz.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0),
    [answers],
  )

  const pick = (qi, oi) => {
    if (submitted) return
    setAnswers((a) => ({ ...a, [qi]: oi }))
  }

  const reset = () => {
    setAnswers({})
    setSubmitted(false)
  }

  const percent = Math.round((score / quiz.length) * 100)
  const grade =
    percent >= 90 ? 'Гайхалтай!' :
    percent >= 70 ? 'Сайн' :
    percent >= 50 ? 'Дунд' : 'Дахин уншаарай'

  return (
    <section className="card">
      <h2>Шалгалт ({quiz.length} асуулт)</h2>
      <ol className="quiz">
        {quiz.map((q, qi) => (
          <li key={qi}>
            <div className="q">{q.q}</div>
            <div className="options">
              {q.options.map((opt, oi) => {
                const picked = answers[qi] === oi
                const correct = submitted && oi === q.answer
                const wrong = submitted && picked && oi !== q.answer
                return (
                  <button
                    key={oi}
                    className={
                      'opt' +
                      (picked ? ' picked' : '') +
                      (correct ? ' correct' : '') +
                      (wrong ? ' wrong' : '')
                    }
                    onClick={() => pick(qi, oi)}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </li>
        ))}
      </ol>

      <div className="actions">
        {!submitted ? (
          <button
            className="primary"
            disabled={Object.keys(answers).length !== quiz.length}
            onClick={() => setSubmitted(true)}
          >
            Дуусгах
          </button>
        ) : (
          <>
            <div className="score">
              Үр дүн: <strong>{score}</strong> / {quiz.length} ({percent}%) — <em>{grade}</em>
            </div>
            <button className="primary" onClick={reset}>
              Дахин эхлэх
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Халхын голын дайн</h1>
        <p className="subtitle">Түүхийн хичээлийн танилцуулга & шалгалт</p>
      </header>
      <Intro />
      <MapSection />
      <Sides />
      <People />
      <Gallery />
      <Monuments />
      <Significance />
      <Quiz />
      <footer>
        <div>Эх сурвалж: Wikipedia, БНМАУ-ын түүхийн материалууд · {new Date().getFullYear()}</div>
        <div className="authors">
          Хийсэн: <strong>Чинбаяр</strong>, <strong>Өлзийхишиг</strong>, <strong>Содбаяр</strong>, <strong>Эрхэмбаяр</strong>
        </div>
      </footer>
    </div>
  )
}
