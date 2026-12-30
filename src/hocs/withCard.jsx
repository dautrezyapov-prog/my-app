import { createElement } from 'react'

/**
 * HOC «Card»: убирает дублирование между FactCard и ErrorCard.
 *
 * Обе плашки — это один и тот же каркас:
 *   div.card.card--{variant}[role] -> header с бейджем -> текст -> строка источника.
 * HOC забирает каркас и ранний `return null` себе, а компоненту оставляет
 * только то, что у него по-настоящему своё: откуда брать текст и как
 * подписать бейдж.
 *
 * @param {Function} mapProps - (props) => ({ visible, text, badge, meta, source }) | null.
 *        Возврат null/to falsy означает «плашку не показывать».
 * @param {Object} config
 * @param {'success'|'error'} config.variant - цвет модификатора .card--*.
 * @param {string} config.role - ARIA-роль плашки ('status' | 'alert').
 * @param {string} [config.name] - имя для devtools (по умолчанию имя Wrapped).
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
