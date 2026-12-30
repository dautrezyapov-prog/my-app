import { ApiError } from '../api/catFactApi.js'
import withCard from '../hocs/withCard.jsx'

/**
 * Красная плашка ошибки — тот же withCard, что и FactCard:
 * каркас и ранний возврат null общие, отличается только
 * извлечение текста из ApiError/обычной Error и подпись бейджа.
 */
const ErrorCard = withCard(
  ({ error, endpoint }) => {
    if (!error) {
      return null
    }

    const isApiError = error instanceof ApiError
    const status = isApiError ? error.status : null
    const text = isApiError
      ? error.displayMessage
      : error.message || 'Неизвестная ошибка.'
    const requestUrl = isApiError && error.url ? error.url : endpoint

    return {
      badge: status === null ? 'Ошибка сети' : `Ошибка · ${status}`,
      text,
      source: requestUrl ? `Запрос: ${requestUrl}` : null,
    }
  },
  { variant: 'error', role: 'alert', name: 'ErrorCard' },
)

export default ErrorCard
