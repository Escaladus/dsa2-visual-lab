import { handout, handoutSections } from '../data/handout.js'
import { traIHandout, traISections } from '../data/traIHandout.js'
import { traIReferenceTranslations } from '../i18n/traIReferences.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './lessonReferences.css'

export default function LessonReferences({ topic }) {
  const { text, language } = useLanguage()
  const labels = traIReferenceTranslations[language]
  const reference = handoutSections[topic]
  const traI = traISections[topic]
  return (
    <>
      {traI && (
        <div className="handout-reference tra1-reference" data-source="traI-2026">
          <strong>{text.ui.handout} · TRA I</strong>
          <span>
            <cite title={traIHandout.title}>{traIHandout.filename}</cite> · {text.ui.materialAuthor}
            :{' '}
            <a href={traIHandout.authorUrl} target="_blank" rel="noreferrer">
              {traIHandout.author}
            </a>{' '}
            · {labels.edition}: <time dateTime={traIHandout.date}>{traIHandout.displayDate}</time> ·
            § {traI.section} · {text.ui.handoutPages} {traI.pages}
          </span>
          <a href={traIHandout.courseUrl} target="_blank" rel="noreferrer">
            {labels.material}
          </a>
          {traI.contributor && (
            <small>
              {labels.contribution}: {traI.contributor}
            </small>
          )}
        </div>
      )}
      <div className="handout-reference" data-source="dsaII-2025">
        {reference.supplementary ? (
          <strong>{text.ui.supplementary}</strong>
        ) : (
          <>
            <strong>{text.ui.handout} · DSA II</strong>
            <span>
              {handout.filename} · {text.ui.materialAuthor}: {handout.author} · {handout.year} · §{' '}
              {reference.section} · {text.ui.handoutPages} {reference.pages}
            </span>
          </>
        )}
      </div>
    </>
  )
}

export function TreeCourseAlignment() {
  const { language } = useLanguage()
  const labels = traIReferenceTranslations[language]
  return (
    <details className="tree-course-alignment">
      <summary>{labels.scopeTitle}</summary>
      <p>{labels.foundation}</p>
      <p>{labels.extensions}</p>
      <p>{labels.emptyTree}</p>
      <p>{labels.generalInorder}</p>
    </details>
  )
}
