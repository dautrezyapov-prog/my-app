/**
 * Плашка с результатом: зелёный фон и текст факта.
 * Рендерится только тогда, когда есть данные (error/loading -> null).
 */
export default function FactCard({ fact, length, endpoint }) {
  if (!fact) {
    return null
  }

  return (
    <div className="card card--success" role="status">
      <div className="card__header">
        <span className="card__badge card__badge--success">Успех · 200 OK</span>
        <span className="card__meta">{length} символов</span>
      </div>

      <p className="card__text">{fact}</p>

      {endpoint ? <p className="card__source">Источник: {endpoint}</p> : null}
    </div>
  )
}
