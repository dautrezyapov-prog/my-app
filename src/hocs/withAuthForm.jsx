import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { selectAuth } from '../slices/authSlice.js'
import ErrorCard from '../components/ErrorCard.jsx'

/**
 * HOC «AuthForm»: убирает дублирование между LoginPage и RegisterPage.
 *
 * До HOC обе страницы заново писали одно и то же:
 *   useState для полей формы -> dispatch(thunk) по submit -> «уже вошёл,
 *   уводим с страницы» через <Navigate> -> каркас form/field -> ErrorCard
 *   -> строка-подсказка со ссылкой на соседнюю страницу.
 * Отличались только поля, подписи и сам экшен. HOC забирает каркас и всю
 * механику себе, странице оставляет декларацию полей и экшен.
 *
 * @param {Function} submitAction - (form) => thunk, который валидирует данные
 *        и кладёт пользователя в Redux. Возвращает true при успехе.
 * @param {Object} config
 * @param {Array<Object>} config.fields - описание полей формы:
 *        { key, label, type = 'text', autoComplete } — порядок задаёт порядок
 *        полей в разметке.
 * @param {string} config.submitLabel - текст кнопки.
 * @param {string} [config.redirectTo] - куда уводить уже вошедшего, если на
 *        странице не было гостевого редиректа (по умолчанию '/facts').
 * @param {Function} [config.getRedirectTo] - (location) => string, имеет приоритет
 *        над redirectTo (нужно входу, чтобы вернуть гостя на исходную страницу).
 * @param {string} config.hintText - текст подсказки под формой.
 * @param {{ to: string, text: string }} config.hintLink - ссылка внутри подсказки.
 * @param {string} [config.name] - имя результата для devtools / Fast Refresh.
 */
export default function withAuthForm(submitAction, config) {
  const {
    fields,
    submitLabel,
    redirectTo = '/facts',
    getRedirectTo,
    hintText,
    hintLink,
    name,
  } = config

  function AuthFormHOC() {
    const dispatch = useDispatch()
    const location = useLocation()
    const { user, error, pending } = useSelector(selectAuth)

    // Начальное состояние собирается из описания полей — его не надо дублировать.
    const [form, setForm] = useState(() =>
      fields.reduce((acc, field) => ({ ...acc, [field.key]: '' }), {}),
    )
    const [justSubmitted, setJustSubmitted] = useState(false)

    const destination = getRedirectTo ? getRedirectTo(location) : redirectTo

    // Уже вошёл — на страницы входа/регистрации его не пускаем.
    if (user || justSubmitted) {
      return <Navigate to={destination} replace />
    }

    const setField = (key) => (event) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }))

    const handleSubmit = (event) => {
      event.preventDefault()
      if (dispatch(submitAction(form))) {
        // Пользователь появился в Redux — сработает <Navigate> выше;
        // флаг на случай, когда store обновляется тем же рендером.
        setJustSubmitted(true)
      }
    }

    return (
      <>
        <form className="form" onSubmit={handleSubmit}>
          {fields.map(({ key, label, type = 'text', autoComplete }) => (
            <label className="field" key={key}>
              <span className="field__label">{label}</span>
              <input
                className="field__input"
                type={type}
                value={form[key]}
                onChange={setField(key)}
                autoComplete={autoComplete}
              />
            </label>
          ))}

          <button className="btn" type="submit" disabled={pending}>
            {submitLabel}
          </button>
        </form>

        {error ? <ErrorCard error={new Error(String(error))} /> : null}

        <p className="hint">
          {hintText} <Link to={hintLink.to}>{hintLink.text}</Link>
          {hintLink.suffix ? ` ${hintLink.suffix}` : ''}
        </p>
      </>
    )
  }

  AuthFormHOC.displayName = name || `withAuthForm(${submitAction.name || 'action'})`
  return AuthFormHOC
}
