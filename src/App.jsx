import { lazy, Suspense, useEffect, useState } from 'react'
import TopicNav from './components/TopicNav.jsx'
import ConceptCard from './components/ConceptCard.jsx'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'
import ThemeSwitcher from './components/ThemeSwitcher.jsx'
import GraphLab from './components/GraphLab.jsx'
import TreeTraversalLab from './components/TreeTraversalLab.jsx'
import SortingLab from './components/SortingLab.jsx'
import ComplexityLab from './components/ComplexityLab.jsx'
import ComplexityQuiz from './components/ComplexityQuiz.jsx'
import HeapLab from './components/HeapLab.jsx'
import { handout, handoutSections } from './data/handout.js'
import { sortingAlgorithms } from './utils/sortingAlgorithms.js'
import { roadmapIds, topics } from './data/topics.js'
import { hasPrimaryTraExamples } from './data/traJavaExamples.js'
import { useLanguage } from './i18n/LanguageContext.jsx'

const RecursionLab = lazy(() => import('./components/RecursionLab.jsx'))
const RecursionQuiz = lazy(() => import('./components/RecursionQuiz.jsx'))
const GraphQuiz = lazy(() => import('./components/GraphQuiz.jsx'))
const JavaExamples = lazy(() => import('./components/JavaExamples.jsx'))
const TraJavaExamples = lazy(() => import('./components/TraJavaExamples.jsx'))
const RecurrenceTreeLab = lazy(() => import('./components/RecurrenceTreeLab.jsx'))
const GraphCodingExercise = lazy(() => import('./components/GraphCodingExercise.jsx'))
const TreeCodingExercise = lazy(() => import('./components/TreeCodingExercise.jsx'))
const GraphBasicsLesson = lazy(() => import('./components/GraphBasicsLesson.jsx'))
const GraphApplicationsLab = lazy(() => import('./components/GraphApplicationsLab.jsx'))
const AlgorithmDesignLesson = lazy(() => import('./components/AlgorithmDesignLesson.jsx'))
const ListIteratorLesson = lazy(() => import('./components/ListIteratorLesson.jsx'))
const BrowserJavaExercise = lazy(() => import('./components/BrowserJavaExercise.jsx'))
const TreeFamiliesLesson = lazy(() => import('./components/TreeFamiliesLesson.jsx'))

// Inline code stays text, including Java generics such as List<T>.
function InlineText({ children }) {
  return children
    .split(/(`[^`]+`)/g)
    .map((part, index) =>
      part.startsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part,
    )
}

function SortingTable() {
  const { text } = useLanguage()
  return (
    <div className="table-wrap">
      <table className="complexity-table">
        <thead>
          <tr>
            <th>{text.ui.algorithm}</th>
            <th>{text.ui.average}</th>
            <th>{text.ui.idea}</th>
          </tr>
        </thead>
        <tbody>
          {sortingAlgorithms.map(({ id, average }, index) => (
            <tr key={id}>
              <td>{text.sorting.algorithms[id].name}</td>
              <td>{average}</td>
              <td>{text.sortingIdeas[index]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Lesson({ topic, onOpen, exercise }) {
  const { text } = useLanguage()
  const { id } = topic
  const page = text.pages[id]
  const reference = handoutSections[id]
  const grid = ['trees', 'recursion'].includes(id)
    ? 'cards-3'
    : ['sets-maps', 'graph-apps', 'java-tools'].includes(id)
      ? 'cards-2'
      : ''

  return (
    <>
      <header className="page-title">
        <span>{id === 'overview' ? 'DSA' : text.groups[topic.group]}</span>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </header>
      <div className="handout-reference">
        {reference.supplementary ? (
          <strong>{text.ui.supplementary}</strong>
        ) : (
          <>
            <strong>{text.ui.handout}</strong>
            <span>
              {handout.filename}
              {handout.author && (
                <>
                  {' '}
                  · {text.ui.materialAuthor}: {handout.author}
                </>
              )}{' '}
              · § {reference.section} · {text.ui.handoutPages} {reference.pages}
            </span>
          </>
        )}
      </div>

      {id === 'overview' && (
        <div className="roadmap">
          {text.roadmap.map(([title, description], index) => (
            <button key={roadmapIds[index]} onClick={() => onOpen(roadmapIds[index])}>
              <span>{index + 1}</span>
              <div>
                <b>{title}</b>
                <small>{description}</small>
              </div>
            </button>
          ))}
        </div>
      )}
      {id === 'algorithm-design' && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <AlgorithmDesignLesson onOpen={onOpen} />
        </Suspense>
      )}
      {id === 'complexity' && <ComplexityLab />}
      {id === 'list-iterator' && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <ListIteratorLesson onOpen={onOpen} />
          <BrowserJavaExercise exercise="playlistPause" />
        </Suspense>
      )}
      {id === 'trees' && (
        <>
          <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
            <TreeFamiliesLesson onOpen={onOpen} />
          </Suspense>
          <TreeTraversalLab />
          <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
            <TreeCodingExercise task="size" />
            <TreeCodingExercise task="height" />
            <TreeCodingExercise task="pre" />
            <TreeCodingExercise task="in" />
            <TreeCodingExercise task="post" />
          </Suspense>
        </>
      )}
      {id === 'heap' && <HeapLab />}
      {id === 'sorting' && (
        <>
          <SortingLab />
          <SortingTable />
        </>
      )}
      {(id === 'graph-dfs' || id === 'graph-bfs') && (
        <GraphLab initialMode={id === 'graph-dfs' ? 'dfs' : 'bfs'} />
      )}
      {(id === 'graph-dfs' || id === 'graph-bfs') && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <GraphCodingExercise task={id === 'graph-bfs' ? 'bfs' : 'dfs'} exercise={exercise} />
          {id === 'graph-bfs' && (
            <GraphCodingExercise task="bfsPath" exercise={exercise} collapsible />
          )}
        </Suspense>
      )}

      {id === 'graph-basics' && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <GraphBasicsLesson />
        </Suspense>
      )}
      {id === 'graph-apps' && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <GraphApplicationsLab />
          <GraphCodingExercise task="components" collapsible />
        </Suspense>
      )}
      {page.cards.length > 0 && id !== 'recursion' && (
        <div className={grid}>
          {page.cards.map(([title, body], index) => (
            <ConceptCard
              key={index}
              title={title}
              accent={
                index === 0 && ['overview', 'sorted-lists', 'graph-dfs', 'graph-bfs'].includes(id)
              }
            >
              {Array.isArray(body) ? (
                <ul>
                  {body.map((item, i) => (
                    <li key={i}>
                      <InlineText>{item}</InlineText>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  <InlineText>{body}</InlineText>
                </p>
              )}
            </ConceptCard>
          ))}
        </div>
      )}

      {id === 'sets' && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <BrowserJavaExercise exercise="pendingSubmissions" />
        </Suspense>
      )}
      {id === 'recursion' && (
        <>
          <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
            <RecursionLab />
          </Suspense>
          <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
            <RecurrenceTreeLab />
          </Suspense>
          <div className="callout-actions">
            <button onClick={() => onOpen('trees')}>{text.recursion.treesLink}</button>
            <button onClick={() => onOpen('graph-dfs')}>{text.recursion.dfsLink}</button>
          </div>
        </>
      )}
      {id === 'graph-basics' && (
        <div className="callout-actions">
          <button onClick={() => onOpen('graph-dfs')}>{text.ui.goDfs}</button>
          <button onClick={() => onOpen('graph-bfs')}>{text.ui.goBfs}</button>
        </div>
      )}
      {['sorted-lists', 'adts', 'java-tools'].includes(id) && (
        <div className="callout-actions">
          <button onClick={() => onOpen('list-iterator')}>{text.listIterator.link}</button>
        </div>
      )}
      {!['overview', 'algorithm-design'].includes(id) && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          {hasPrimaryTraExamples(id) && <TraJavaExamples topicId={id} />}
          <JavaExamples topicId={id} />
          {!hasPrimaryTraExamples(id) && <TraJavaExamples topicId={id} />}
        </Suspense>
      )}
      {id === 'complexity' && <ComplexityQuiz />}
      {id === 'recursion' && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <RecursionQuiz />
        </Suspense>
      )}
      {(id === 'graph-dfs' || id === 'graph-bfs') && (
        <Suspense fallback={<p role="status">{text.recursion.enhancements.loading}</p>}>
          <GraphQuiz />
        </Suspense>
      )}
      {id === 'graph-analysis' && (
        <div className="callout-actions">
          <button onClick={() => onOpen('graph-dfs')}>{text.recursion.dfsLink}</button>
          <button onClick={() => onOpen('graph-bfs')}>BFS →</button>
        </div>
      )}
    </>
  )
}

export default function App() {
  const { text } = useLanguage()
  const [route, setRoute] = useState(() => location.hash.slice(1) || 'overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, exercise] = route.split('/')
  const current = topics.find(topic => topic.id === active) ?? topics[0]

  function open(id) {
    setRoute(id)
    location.hash = id
    setMenuOpen(false)
    if (!id.includes('/')) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const handleHash = () => setRoute(location.hash.slice(1) || 'overview')
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  return (
    <div className="app-layout">
      <div
        className={`mobile-overlay ${menuOpen ? 'show' : ''}`}
        onClick={() => setMenuOpen(false)}
      />
      <div id="topic-sidebar" className={`sidebar-wrap ${menuOpen ? 'open' : ''}`}>
        <TopicNav active={current.id} onSelect={open} />
      </div>
      <main className="content">
        <div className="content-top">
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="topic-sidebar"
            onClick={() => setMenuOpen(value => !value)}
          >
            ☰ {text.ui.topics}
          </button>
          <strong className="mobile-brand">DSA Visual Lab</strong>
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
        <div className="content-inner">
          <Lesson key={current.id} topic={current} onOpen={open} exercise={exercise} />
        </div>
        <footer>
          <p>
            {text.ui.footer} <a href="https://github.com/Escaladus">Denis</a>
          </p>
          <p>{text.ui.courseCredit}</p>
          <p>{text.ui.aiCredit}</p>
        </footer>
      </main>
    </div>
  )
}
