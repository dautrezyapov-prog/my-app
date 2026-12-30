import withCard from '../hocs/withCard.jsx'

/**
 * Зелёная плашка результата собрана через HOC withCard:
 * каркас, ARIA-роль и «не показывать, если данных нет» живут в HOC,
 * здесь — только отображение данных API на конкретную разметку.
 */
const FactCard = withCard(
  ({ fact, length, endpoint }) => {
    if (!fact) {
      return null
    }
    return {
      badge: 'Успех · 200 OK',
      meta: `${length} символов`,
      text: fact,
      source: endpoint ? `Источник: ${endpoint}` : null,
    }
  },
  { variant: 'success', role: 'status', name: 'FactCard' },
)

export default FactCard

