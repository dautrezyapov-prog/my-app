import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  CAT_FACTS_ENDPOINTS,
  DEFAULT_ENDPOINT,
} from '../api/catFactApi.js'
import { fetchCatFact, selectFactsState } from '../slices/catFactsSlice.js'
import FetchFactButton from './FetchFactButton.jsx'
import FactCard from './FactCard.jsx'
import ErrorCard from './ErrorCard.jsx'
import withPanel from '../hocs/withPanel.jsx'

/**
 * Контейнер: состояние запроса (loading / data / error) живёт в Redux,
 * компонент только диспатчит fetchCatFact и выбирает данные селектором.
 * Каркас панели (заголовок/подзаголовок) наденет HOC withPanel —
 * export default в конце файла.
 */
function CatFactsPanelBody() {
  const dispatch = useDispatch()
  const { loading, fact, error } = useSelector(selectFactsState)
  const [endpointId, setEndpointId] = useState(DEFAULT_ENDPOINT.id)
  const abortRef = useRef(null)

  const endpoint =
    CAT_FACTS_ENDPOINTS.find((item) => item.id === endpointId) ?? DEFAULT_ENDPOINT

  // Отменяем незавершённый thunk при размонтировании панели.
  useEffect(() => () => abortRef.current?.abort(), [])

  const loadFact = useCallback(() => {
    abortRef.current?.abort()
    const promise = dispatch(fetchCatFact(endpoint.url))
    abortRef.current = { abort: () => promise.abort() }
  }, [dispatch, endpoint.url])

  return (
    <>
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
    </>
  )
}

// Каркас section.panel + title/subtitle приходят от страницы-обёртки.
const CatFactsPanel = withPanel(CatFactsPanelBody, { name: 'CatFactsPanel' })

export default CatFactsPanel
