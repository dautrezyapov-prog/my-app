/**
 * HOC панели: Bootstrap .card -> заголовок -> подзаголовок -> children.
 * Общий каркас для всех страниц.
 *
 * @param {Function} Wrapped - контент панели.
 * @param {Object} [options]
 * @param {string} [options.name] - имя для displayName и Fast Refresh.
 */
export default function withPanel(Wrapped, { name } = {}) {
  function PanelHOC({ title, subtitle, children, ...rest }) {
    return (
      <section className="card shadow-sm">
        <div className="card-body p-4">
          <h1 className="h3 mb-1">{title}</h1>
          {subtitle ? <p className="text-secondary">{subtitle}</p> : null}
          <Wrapped {...rest}>{children}</Wrapped>
        </div>
      </section>
    )
  }

  PanelHOC.displayName = name || `withPanel(${Wrapped.displayName || Wrapped.name || 'Component'})`
  return PanelHOC
}
