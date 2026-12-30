// Bootstrap-классы плашки по её типу.
const VARIANTS = {
  success: { alert: 'alert alert-success border-start border-success border-4', badge: 'text-bg-success' },
  error: { alert: 'alert alert-danger border-start border-danger border-4', badge: 'text-bg-danger' },
}

/**
 * HOC плашки — общий каркас для FactCard и ErrorCard:
 * Bootstrap .alert -> badge -> текст -> источник, плюс ранний return null.
 *
 * @param {Function} mapProps - (props) => { text, badge, meta, source } | null; null — не показывать.
 * @param {Object} config
 * @param {'success'|'error'} config.variant - цветовая схема alert/badge.
 * @param {string} config.role - ARIA-роль ('status' | 'alert').
 * @param {string} [config.name] - имя для devtools.
 */
export default function withCard(mapProps, { variant, role, name } = {}) {
  function CardHOC(props) {
    const content = mapProps(props)
    if (!content) {
      return null
    }

    const { text, badge, meta, source } = content
    const { alert, badge: badgeClass } = VARIANTS[variant]

    return (
      <div className={alert} role={role}>
        <div className="d-flex align-items-center gap-2 mb-2">
          <span className={`badge ${badgeClass} text-uppercase`}>{badge}</span>
          {meta ? <span className="small opacity-75">{meta}</span> : null}
        </div>
        <p className="mb-0">{text}</p>
        {source ? <p className="small opacity-75 text-break mb-0 mt-2">{source}</p> : null}
      </div>
    )
  }

  CardHOC.displayName = name || `withCard(${variant})`
  return CardHOC
}
