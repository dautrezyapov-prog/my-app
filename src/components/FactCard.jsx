import withCard from '../hocs/withCard.jsx'

// Зелёная плашка факта: каркас и скрытие без данных — в withCard.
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

