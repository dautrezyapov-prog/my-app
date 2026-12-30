/**
 * HOC панели: section.panel -> title -> subtitle -> children.
 * Общий каркас для всех страниц.
 *
 * @param {Function} Wrapped - контент панели.
 * @param {Object} [options]
 * @param {string} [options.name] - имя для displayName и Fast Refresh.
 */
export default function withPanel(Wrapped, { name } = {}) {
  function PanelHOC({ title, subtitle, children, ...rest }) {
    return (
      <section className="panel">
        <h1 className="panel__title">{title}</h1>
        {subtitle ? <p className="panel__subtitle">{subtitle}</p> : null}
        <Wrapped {...rest}>{children}</Wrapped>
      </section>
    )
  }

  PanelHOC.displayName = name || `withPanel(${Wrapped.displayName || Wrapped.name || 'Component'})`
  return PanelHOC
}
