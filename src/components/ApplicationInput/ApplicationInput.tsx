import { useState, useEffect, useRef } from 'react'
import { useApplicationStore, type ApplicationStatus } from '../../store/useApplicationStore'
import './ApplicationInput.css'

// ─── JD → Job Title + Company simple parser ───────────────
function parseJD(text: string): { jobTitle: string; company: string } {
  const titlePatterns = [
    /(?:position|role|job title|title)[:\s]+([^\n,\.]{3,60})/i,
    /we(?:'re| are) (?:hiring|looking for|seeking) (?:a|an) ([^\n,\.]{3,60})/i,
    /^([A-Z][a-zA-Z\s&\-\/]+(?:Engineer|Designer|Manager|Director|Lead|Developer|Analyst|Specialist|Coordinator|Executive|Officer|Head|VP|Senior|Junior)[^\n]*)/m,
  ]
  const companyPatterns = [
    /(?:at|@|company|employer)[:\s]+([A-Z][a-zA-Z0-9\s&\-\.]{1,50})/i,
    /(?:join|working at|work at)\s+([A-Z][a-zA-Z0-9\s&\-\.]{1,40})/i,
    /^([A-Z][a-zA-Z0-9\s&\.]{1,40})(?:\s+is|\s+are|\s+has)\b/m,
  ]

  let jobTitle = ''
  let company = ''

  for (const pattern of titlePatterns) {
    const match = text.match(pattern)
    if (match?.[1]) { jobTitle = match[1].trim().replace(/\.$/, ''); break }
  }
  for (const pattern of companyPatterns) {
    const match = text.match(pattern)
    if (match?.[1]) { company = match[1].trim().replace(/\.$/, ''); break }
  }

  return { jobTitle, company }
}

const PROCESSING_MESSAGES = [
  'Reading the job description…',
  'Mapping your skills to their requirements…',
  'Crafting your tailored CV…',
  'Writing a cover letter that sounds like you…',
  'Building your interview prep guide…',
  'Almost there — finalising your kit…',
]

const SUGGESTED_TEMPLATES = [
  { role: 'Senior Product Designer', company: 'Tech Startup' },
  { role: 'UX Research Lead', company: 'Scale-up' },
  { role: 'Head of Product', company: 'Series B' },
]

export default function ApplicationInput() {
  const [jdText, setJdText] = useState('')
  const [jobTitle, setJobTitle] = useState('')
  const [company, setCompany] = useState('')
  const [fieldsVisible, setFieldsVisible] = useState(false)
  const [msgIndex, setMsgIndex] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const { kitStatus, kitProgress, setKitStatus, setProcessingJob, setKitProgress, addApplication, resetKit } =
    useApplicationStore()

  // Auto-expand fields when JD pasted
  useEffect(() => {
    if (jdText.length > 40) {
      const parsed = parseJD(jdText)
      if (parsed.jobTitle) setJobTitle(parsed.jobTitle)
      if (parsed.company) setCompany(parsed.company)
      setFieldsVisible(true)
    } else {
      setFieldsVisible(false)
    }
  }, [jdText])

  // Cycle through processing messages
  useEffect(() => {
    if (kitStatus === 'processing') {
      timerRef.current = setInterval(() => {
        setMsgIndex((i) => (i + 1) % PROCESSING_MESSAGES.length)
      }, 3200)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [kitStatus])

  const handleBuild = () => {
    if (!jdText.trim() || kitStatus === 'processing') return

    const title = jobTitle || 'New Role'
    const co = company || 'Target Company'

    setProcessingJob(title, co)
    setKitStatus('processing')
    setKitProgress(0)
    setMsgIndex(0)

    // Simulate 20s processing with incremental progress
    let elapsed = 0
    const TOTAL = 20000
    const TICK = 400
    const interval = setInterval(() => {
      elapsed += TICK
      setKitProgress(Math.min(Math.round((elapsed / TOTAL) * 100), 99))
      if (elapsed >= TOTAL) {
        clearInterval(interval)
        setKitProgress(100)
        setKitStatus('ready')

        // Add new card to tracker
        const matchPct = 70 + Math.floor(Math.random() * 25)
        addApplication({
          company: co,
          role: title,
          status: 'Applied' as ApplicationStatus,
          matchPercent: matchPct,
          documents: { cv: true, coverLetter: true, prepGuide: true },
          appliedAt: new Date().toISOString().slice(0, 10),
          logoInitial: co.charAt(0).toUpperCase(),
          logoColor: '#eff6ff',
          progressPercent: 20,
        })

        // Reset form after 3s
        setTimeout(() => {
          setJdText('')
          setJobTitle('')
          setCompany('')
          setFieldsVisible(false)
          resetKit()
        }, 3000)
      }
    }, TICK)
  }

  const isProcessing = kitStatus === 'processing'
  const isReady = kitStatus === 'ready'
  const hasContent = jdText.trim().length > 0

  return (
    <section className="app-input">
      <div className="app-input__card fade-in-up" style={{ animationDelay: '80ms' }}>
        {/* Header */}
        <div className="app-input__header">
          <span className="app-input__step-badge">Step 1</span>
          <p className="app-input__title">
            Paste a Job Description — your AI coach takes it from here
          </p>
        </div>

        {/* JD Textarea */}
        <div className={`app-input__textarea-wrap ${hasContent ? 'app-input__textarea-wrap--filled' : ''}`}>
          <textarea
            className="app-input__textarea"
            placeholder={`Paste the full job description here…\n\ne.g. "We're looking for a Senior Product Designer who can lead end-to-end design at scale…"`}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            disabled={isProcessing}
            rows={4}
          />
        </div>

        {/* Auto-expand fields */}
        <div className={`app-input__fields ${fieldsVisible ? 'app-input__fields--visible' : ''}`}>
          <div className="app-input__field-group">
            <label className="app-input__label">Job Title</label>
            <input
              type="text"
              className="app-input__field"
              placeholder="Auto-detected from JD"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              disabled={isProcessing}
            />
          </div>
          <div className="app-input__field-group">
            <label className="app-input__label">Company</label>
            <input
              type="text"
              className="app-input__field"
              placeholder="Auto-detected from JD"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              disabled={isProcessing}
            />
          </div>
        </div>

        {/* Processing state */}
        {isProcessing && (
          <div className="app-input__processing">
            <div className="app-input__progress-bar">
              <div
                className="app-input__progress-fill"
                style={{ width: `${kitProgress}%` }}
              />
            </div>
            <p className="app-input__processing-msg">
              <span className="app-input__spinner" />
              {PROCESSING_MESSAGES[msgIndex]}
            </p>
          </div>
        )}

        {/* Success state */}
        {isReady && (
          <div className="app-input__success fade-in-up">
            ✅ Your application kit is ready — check your pipeline below!
          </div>
        )}

        {/* CTA row */}
        {!isProcessing && !isReady && (
          <div className="app-input__cta-row">
            {jdText.trim().length === 0 && (
              <div className="app-input__templates">
                <span className="app-input__templates-label">Try a template:</span>
                {SUGGESTED_TEMPLATES.map((t) => (
                  <button
                    key={t.role}
                    className="app-input__template-chip"
                    onClick={() => {
                      setJobTitle(t.role)
                      setCompany(t.company)
                      setFieldsVisible(true)
                      setJdText(`We are looking for a ${t.role} at our ${t.company}. The ideal candidate has strong experience in product design, user research, and cross-functional collaboration.`)
                    }}
                  >
                    {t.role}
                  </button>
                ))}
              </div>
            )}
            <div className="app-input__actions">
              <p className="app-input__hint">
                Your tailored CV, Cover Letter &amp; prep guide in ~20s
              </p>
              <button
                className="app-input__build-btn"
                onClick={handleBuild}
                disabled={!hasContent}
              >
                Build my application kit →
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
