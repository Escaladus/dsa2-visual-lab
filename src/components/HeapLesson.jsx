import { useLanguage } from '../i18n/LanguageContext.jsx'
import { heapLessonTranslations } from '../i18n/heapLesson.js'
import { heapExamples } from '../utils/heapAlgorithms.js'
import { buildBst } from '../utils/bstLesson.js'
import { avlInorder } from '../utils/avlLesson.js'
import { heapOperationCode } from '../utils/heapCode.js'
import ExecutionCode from './ExecutionCode.jsx'
import TreePicture from './TreePicture.jsx'
import source from '../lessons/HeapOperationsLesson.java?raw'
import download from '../lessons/HeapOperationsLesson.java?url&no-inline'
import queueSource from '../lessons/TraHeapModesLesson.java?raw'
import queueDownload from '../lessons/TraHeapModesLesson.java?url&no-inline'
import './treeFamilies.css'
import './heapLesson.css'

const operationCodes = Object.fromEntries(
  ['offer', 'peek', 'poll'].map(operation => [operation, heapOperationCode(source, operation)]),
)
const bst = buildBst([5, 3, 7, 2, 6, 9])
function arrayTree(values, index = 0) {
  return index < values.length
    ? {
        id: index,
        key: values[index],
        left: arrayTree(values, 2 * index + 1),
        right: arrayTree(values, 2 * index + 2),
      }
    : null
}

export function HeapOperationSource({ step, initial }) {
  const { language } = useLanguage()
  const labels = heapLessonTranslations[language]
  const operation = step.operation
  const method = operationCodes[operation]
  const input = initial.nodes.map(node => node.value).join(',') || '""'
  const value = operation === 'offer' ? initial.message.values.value : 0
  return (
    <details className="heap-java heap-lesson-details">
      <summary>{labels.javaTitle}</summary>
      {method ? (
        <>
          <p>{labels.javaNote}</p>
          <ExecutionCode
            code={method.code}
            line={method.lines[step.message.key]}
            label={labels.javaTitle}
          />
        </>
      ) : (
        <p>{labels.selectOperation}</p>
      )}
      <a className="java-download" href={download} download="HeapOperationsLesson.java">
        {labels.download}
      </a>
      {method && (
        <pre className="code-block" tabIndex={0}>
          <code>{`javac HeapOperationsLesson.java\njava HeapOperationsLesson ${step.mode} ${input} ${operation} ${value}`}</code>
        </pre>
      )}
    </details>
  )
}

export default function HeapLesson({ mode, onTryDuplicates }) {
  const { language } = useLanguage()
  const labels = heapLessonTranslations[language]
  const heap = arrayTree(heapExamples[mode])
  return (
    <div className="heap-lesson">
      <section aria-labelledby="heap-mechanism-title">
        <h3 id="heap-mechanism-title">{labels.mechanism}</h3>
        <div className="heap-methods">
          {[
            ['offer · ↑', labels.offerSteps],
            ['poll · ↓', labels.pollSteps],
          ].map(([title, steps]) => (
            <div className="heap-method" key={title}>
              <h4>{title}</h4>
              <ol>
                {steps.map(step => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p>{labels.peekNote}</p>
        <h4>{labels.complexityTitle}</h4>
        <p>{labels.complexity}</p>
        <p>{labels.memory}</p>
      </section>
      <details className="heap-lesson-details heap-comparison">
        <summary>{labels.comparison}</summary>
        <p>{labels.comparisonNote}</p>
        <div className="heap-methods">
          {[
            [labels.heap, heap],
            [labels.bst, bst],
          ].map(([title, tree]) => (
            <div className="heap-method" key={title}>
              <h4>{title}</h4>
              <TreePicture tree={tree} label={title} />
              <p>{labels.inorder}</p>
              <code className="heap-inorder">{avlInorder(tree).join(' → ')}</code>
            </div>
          ))}
        </div>
        <p>{labels.inorderNote}</p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label={labels.comparison}>
          <table>
            <thead>
              <tr>
                {labels.columns.map(column => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.rows.map(([name, heapCell, bstCell]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{heapCell}</td>
                  <td>{bstCell}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{labels.balancedNote}</p>
      </details>
      <section aria-labelledby="heap-duplicates-title">
        <h3 id="heap-duplicates-title">{labels.duplicatesTitle}</h3>
        <p>{labels.duplicatesNote}</p>
        <div className="heap-practice">
          <h4>{labels.practice}</h4>
          <p>{labels.practiceText}</p>
          <button type="button" onClick={onTryDuplicates}>
            {labels.duplicatesExample}
          </button>
          <details>
            <summary>{labels.answer}</summary>
            <p>{mode === 'min' ? labels.answerMin : labels.answerMax}</p>
          </details>
        </div>
      </section>
      <details className="heap-lesson-details heap-queue-source">
        <summary>{labels.queueTitle}</summary>
        <p>{labels.queueNote}</p>
        <p>{labels.queueCodeNote}</p>
        <p>
          <a
            href="https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/util/PriorityQueue.html"
            target="_blank"
            rel="noreferrer"
          >
            Java 11 · PriorityQueue
          </a>
        </p>
        <pre className="code-block" tabIndex={0}>
          <code>{queueSource}</code>
        </pre>
        <a className="java-download" href={queueDownload} download="TraHeapModesLesson.java">
          TraHeapModesLesson.java
        </a>
        <pre className="code-block" tabIndex={0}>
          <code>
            {
              'javac -cp traj.jar TraHeapModesLesson.java\njava -cp ".:traj.jar" TraHeapModesLesson\n// [2, 5, 5]\n// [5, 5, 2]'
            }
          </code>
        </pre>
      </details>
      <details className="heap-lesson-details heap-catalog">
        <summary>{labels.catalogTitle}</summary>
        <p>{labels.catalogNote}</p>
        {labels.catalog.map(([title, body]) => (
          <section key={title}>
            <h4>{title}</h4>
            <p>{body}</p>
          </section>
        ))}
        <p>
          {labels.references}:{' '}
          <a
            href="https://courses.csail.mit.edu/6.854/21/Notes/n01-fibonacci.html"
            target="_blank"
            rel="noreferrer"
          >
            MIT 6.854 · Fibonacci Heaps
          </a>
        </p>
      </details>
    </div>
  )
}
