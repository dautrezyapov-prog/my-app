import { createElement } from 'react'

/**
 * HOC плашки — общий каркас для FactCard и ErrorCard:
 * div.card.card--{variant}[role] -> бейдж -> текст -> источник,
 * плюс ранний return null. Компоненту остаётся вернуть содержимое.
 *
 * @param {Function} mapProps - (props) => { text, badge, meta, source } | null; null — не показывать.
 * @param {Object} config
 * @param {'success'|'error'} config.variant - цвет модификатора .card--*.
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

    return createElement(
      'div',
      { className: `card card--${variant}`, role },
      createElement(
        'div',
        { className: 'card__header' },
        createElement('span', { className: `card__badge card__badge--${variant}` }, badge),
        meta ? createElement('span', { className: 'card__meta' }, meta) : null,
      ),
      createElement('p', { className: 'card__text' }, text),
      source ? createElement('p', { className: 'card__source' }, source) : null,
    )
  }

  CardHOC.displayName = name || `withCard(${variant})`
  return CardHOC
}
