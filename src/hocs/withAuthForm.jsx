import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { selectAuth } from '../slices/authSlice.js'
import ErrorCard from '../components/ErrorCard.jsx'

/**
 * HOC формы входа/регистрации: общий каркас form/field, состояние полей,
 * dispatch экшена, редирект уже вошедшего, ErrorCard и подсказка со ссылкой.
 * Страница задаёт только поля, подписи и экшен.
 *
 * @param {Function} submitAction - (form) => thunk, возвращает true при успехе.
 * @param {Object} config
 * @param {Array<Object>} config.fields - поля формы: { key, label, type = 'text', autoComplete }.
 * @param {string} config.submitLabel - текст кнопки.
 * @param {string} [config.redirectTo] - куда уводить вошедшего (по умолчанию '/facts').
 * @param {Function} [config.getRedirectTo] - (location) => string, приоритетнее redirectTo.
 * @param {string} config.hintText - текст подсказки под формой.
 * @param {{ to: string, text: string }} config.hintLink - ссылка в подсказке.
 * @param {string} [config.name] - имя для devtools / Fast Refresh.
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

    // Пустые поля берутся из описания fields, а не дублируются вручную.
    const [form, setForm] = useState(() =>
      fields.reduce((acc, field) => ({ ...acc, [field.key]: '' }), {}),
    )
    const [justSubmitted, setJustSubmitted] = useState(false)

    const destination = getRedirectTo ? getRedirectTo(location) : redirectTo

    // Уже вошёл — на вход/регистрацию не пускаем.
    if (user || justSubmitted) {
      return <Navigate to={destination} replace />
    }

    const setField = (key) => (event) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }))

    const handleSubmit = (event) => {
      event.preventDefault()
      if (dispatch(submitAction(form))) {
        // Флаг-страховка на случай, когда store обновится уже после рендера.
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
