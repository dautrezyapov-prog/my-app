/**
 * HOC «Panel»: общий каркас панели (section.panel -> заголовок -> подзаголовок
 * -> children). Раньше этот каркас был зашит прямо в CatFactsPanel; теперь его
 * переиспользуют обе фактовые страницы и страница 404 со своими title/subtitle.
 *
 * @param {Function} Wrapped - контент панели.
 * @param {Object} [options]
 * @param {string} [options.name] - имя результата обёртки: оно попадает в
 *        displayName и в `export default <Имя>`, чтобы React Fast Refresh
 *        видел именованный компонент (анонимный экспорт ломает hot reload).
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
