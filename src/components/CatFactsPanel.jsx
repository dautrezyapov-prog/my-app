import { useCallback, useEffect, useRef, useState } from 'react'
import {
  CAT_FACTS_ENDPOINTS,
  DEFAULT_ENDPOINT,
  fetchRandomFact,
} from '../api/catFactApi.js'
import FetchFactButton from './FetchFactButton.jsx'
import FactCard from './FactCard.jsx'
import ErrorCard from './ErrorCard.jsx'

/**
 * Контейнер: хранит состояние запроса (loading / data / error)
 * и решает, какую плашку показать — зелёную (данные) или красную (ошибка).
 */
export default function CatFactsPanel() {
  const [endpointId, setEndpointId] = useState(DEFAULT_ENDPOINT.id)
  const [loading, setLoading] = useState(false)
  const [fact, setFact] = useState(null)
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  const endpoint =
    CAT_FACTS_ENDPOINTS.find((item) => item.id === endpointId) ?? DEFAULT_ENDPOINT

  // Отменяем незавершённый запрос, если компонент размонтирован.
  useEffect(() => () => abortRef.current?.abort(), [])

  const loadFact = useCallback(async () => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    // Новая попытка: убираем и ошибку, и старые данные,
    // чтобы на форме не было одновременно зелёной и красной плашки.
    setError(null)
    setFact(null)

    try {
      const data = await fetchRandomFact(endpoint.url, { signal: controller.signal })
      if (controller.signal.aborted) {
        return
      }
      setFact(data)
    } catch (caught) {
      if (caught?.name === 'AbortError') {
        return
      }
      setError(caught)
      console.error('Не удалось получить факт о коте:', caught)
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [endpoint.url])

  return (
    <section className="panel">
      <h1 className="panel__title">Факты о котах</h1>
      <p className="panel__subtitle">
        Нажмите кнопку — компонент сходит в API и покажет результат в отдельной плашке.
      </p>

      <div className="panel__controls">
        <label className="field">
          <span className="field__label">Эндпоинт API</span>
          <select
            className="field__select"
            value={endpointId}
            onChange={(event) => setEndpointId(event.target.value)}
            disabled={loading}
          >
            {CAT_FACTS_ENDPOINTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <FetchFactButton onClick={loadFact} loading={loading} />
      </div>

      <div className="panel__results">
        {loading ? <p className="hint">Запрашиваем данные у {endpoint.url} …</p> : null}

        {!loading ? <FactCard fact={fact?.fact} length={fact?.length} endpoint={endpoint.url} /> : null}

        {!loading ? <ErrorCard error={error} endpoint={endpoint.url} /> : null}

        {!loading && !fact && !error ? (
          <p className="hint hint--muted">
            Здесь появится зелёная плашка с фактом или красная — с текстом ошибки.
          </p>
        ) : null}
      </div>
    </section>
  )
}
