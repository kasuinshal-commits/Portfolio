import { useMemo, useState } from 'react'

export default function ResumeDrawer({ sections }) {
  const [open, setOpen] = useState(false)

  const stats = useMemo(() => {
    const count = sections.reduce((acc, s) => acc + (s.items?.length ?? 0), 0)
    return {
      sections: sections.length,
      items: count,
    }
  }, [sections])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-primary"
        aria-label="View resume highlights"
      >
        View Highlights
        <span aria-hidden="true">{'>'}</span>
      </button>

      {open ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-head">
              <div>
                <div className="modal-kicker">
                  {stats.sections} sections / {stats.items} items
                </div>
                <h3>Resume Highlights</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="icon-button"
                aria-label="Close highlights"
              >
                x
              </button>
            </div>

            <div className="modal-body">
              {sections.map((s) => (
                <div key={s.title} className="resume-group">
                  <h4>{s.title}</h4>
                  {s.items?.length ? (
                    <ul>
                      {s.items.map((it, idx) => (
                        <li key={idx}>{it}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="modal-actions">
              <a
                href="/Resume.pdf"
                download
                className="btn btn-primary"
                aria-label="Download resume PDF"
              >
                Download Resume
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-ghost"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

