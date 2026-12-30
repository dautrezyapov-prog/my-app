import { ApiError } from '../api/catFactApi.js'

/**
 * Плашка с ошибкой: красный фон и текст ошибки.
 * Возвращает null, когда ошибки нет — то есть показывается только при ошибках.
 */
export default function ErrorCard({ error, endpoint }) {
  if (!error) {
    return null
  }

  const isApiError = error instanceof ApiError
  const status = isApiError ? error.status : null
  const message = isApiError ? error.displayMessage : error.message || 'Неизвестная ошибка.'
  const requestUrl = isApiError && error.url ? error.url : endpoint

  return (
    <div className="card card--error" role="alert">
      <div className="card__header">
        <span className="card__badge card__badge--error">
          {status === null ? 'Ошибка сети' : `Ошибка · ${status}`}
        </span>
      </div>

      <p className="card__text">{message}</p>

      {requestUrl ? <p className="card__source">Запрос: {requestUrl}</p> : null}
    </div>
  )
}
