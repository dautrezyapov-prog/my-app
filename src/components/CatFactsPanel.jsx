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

// Контейнер: loading / fact / error берутся из Redux, отмена запроса — при размонтировании.
function CatFactsPanelBody() {
  const dispatch = useDispatch()
  const { loading, fact, error } = useSelector(selectFactsState)
  const [endpointId, setEndpointId] = useState(DEFAULT_ENDPOINT.id)
  const abortRef = useRef(null)

  const endpoint =
    CAT_FACTS_ENDPOINTS.find((item) => item.id === endpointId) ?? DEFAULT_ENDPOINT

  useEffect(() => () => abortRef.current?.abort(), [])

  const loadFact = useCallback(() => {
    abortRef.current?.abort()
    const promise = dispatch(fetchCatFact(endpoint.url))
    abortRef.current = { abort: () => promise.abort() }
  }, [dispatch, endpoint.url])

  return (
    <>
      <div className="row g-3 align-items-end">
        <div className="col-12 col-md">
          <label className="form-label small text-secondary" htmlFor="endpoint">
            Эндпоинт API
          </label>
          <select
            id="endpoint"
            className="form-select"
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
        </div>

        <div className="col-12 col-md-auto">
          <FetchFactButton onClick={loadFact} loading={loading} />
        </div>
      </div>

      <div className="d-flex flex-column gap-3 mt-4">
        {loading ? <p className="text-secondary small mb-0">Запрашиваем данные у {endpoint.url} …</p> : null}

        {!loading ? <FactCard fact={fact?.fact} length={fact?.length} endpoint={endpoint.url} /> : null}

        {!loading ? <ErrorCard error={error} endpoint={endpoint.url} /> : null}

        {!loading && !fact && !error ? (
          <p className="small text-secondary border border-dashed rounded p-3 text-center mb-0">
            Здесь появится зелёная плашка с фактом или красная — с текстом ошибки.
          </p>
        ) : null}
      </div>
    </>
  )
}

const CatFactsPanel = withPanel(CatFactsPanelBody, { name: 'CatFactsPanel' })

export default CatFactsPanel
