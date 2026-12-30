/**
 * Слой работы с API кошачьих фактов (https://catfact.ninja).
 *
 * Держим весь HTTP в одном месте: компоненты только вызывают
 * fetchRandomFact() и ловят ApiError.
 */

export const CAT_FACTS_ENDPOINTS = [
  {
    id: 'fact',
    label: '/fact — случайный факт (зелёная плашка)',
    url: 'https://catfact.ninja/fact',
  },
  {
    id: 'breeds',
    label: '/breeds — список пород (в ответе нет поля fact → ошибка)',
    url: 'https://catfact.ninja/breeds',
  },
  {
    id: 'missing',
    label: '/fact/999999 — несуществующая запись (HTTP 404 → ошибка)',
    url: 'https://catfact.ninja/fact/999999',
  },
]

export const DEFAULT_ENDPOINT = CAT_FACTS_ENDPOINTS[0]

/** Ответы API, у которых нет поля `fact`. */
const KNOWN_RESPONSE_FIELDS = new Set(['fact', 'length'])

/**
 * Кастомная ошибка API.
 * status === null означает сетевую ошибку (сервер недоступен, отменён запрос и т.п.).
 */
export class ApiError extends Error {
  constructor(message, { status = null, statusText = '', url = null, cause = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.statusText = statusText
    this.url = url
    this.cause = cause
  }

  /** Текст для показа пользователю в плашке с ошибкой. */
  get displayMessage() {
    if (this.status === null) {
      return `Сервер недоступен. ${this.message}`
    }
    const reason = this.statusText ? ` ${this.statusText}` : ''
    return `Ошибка API: HTTP ${this.status}${reason}. ${this.message}`
  }
}

/** HTTP-статус считается успешным, только если он в диапазоне 2xx. */
export function isSuccessfulStatus(status) {
  return status >= 200 && status <= 299
}

/** Приводит ответ к виду { fact, length } или бросает ApiError. */
export function normalizeFact(payload) {
  if (payload && typeof payload.fact === 'string' && payload.fact.trim() !== '') {
    return {
      fact: payload.fact.trim(),
      length: Number.isFinite(payload.length) ? payload.length : payload.fact.trim().length,
    }
  }

  const extraFields = payload && typeof payload === 'object'
    ? Object.keys(payload).filter((key) => !KNOWN_RESPONSE_FIELDS.has(key))
    : []

  let details = 'В ответе нет поля "fact".'
  if (extraFields.length > 0) {
    details += ` Получены поля: ${extraFields.join(', ')}.`
  }
  throw new ApiError(details)
}

/**
 * Достаёт человекочитаемое сообщение из тела ошибки API (GitHub/catfact возвращают { message: ... }).
 */
function pickServerError(text) {
  const trimmed = (text || '').trim()
  if (trimmed === '') {
    return 'Тело ответа пустое.'
  }
  try {
    const parsed = JSON.parse(trimmed)
    const candidate = parsed.message || parsed.error || parsed.detail
    if (typeof candidate === 'string' && candidate.trim() !== '') {
      return candidate.trim()
    }
  } catch {
    // тело не JSON — показываем его как есть
  }
  return trimmed.length > 180 ? `${trimmed.slice(0, 180)}…` : trimmed
}

/**
 * Основная функция: делает GET-запрос и возвращает { fact, length }.
 *
 * Бросает ApiError, если:
 *  - статус ответа не 2xx (задача «со звёздочкой»);
 *  - ответ пришёл, но без поля fact;
 *  - запрос не удался на сетевом уровне.
 */
export async function fetchRandomFact(url = DEFAULT_ENDPOINT.url, { signal } = {}) {
  let response

  try {
    response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error
    }
    throw new ApiError(error?.message || 'Запрос не выполнен.', { url, cause: error })
  }

  const text = await response.text().catch(() => '')

  if (!isSuccessfulStatus(response.status)) {
    throw new ApiError(pickServerError(text), {
      status: response.status,
      statusText: response.statusText,
      url: response.url || url,
    })
  }

  let payload
  try {
    payload = JSON.parse(text)
  } catch {
    throw new ApiError('Ответ не является корректным JSON.', {
      status: response.status,
      statusText: response.statusText,
      url: response.url || url,
    })
  }

  return normalizeFact(payload)
}
