/**
 * Кнопка вызова API. Пока запрос в полёте — кнопка заблокирована,
 * чтобы не запускать параллельные запросы.
 */
export default function FetchFactButton({ onClick, loading, disabled = false }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={onClick}
      disabled={loading || disabled}
    >
      {loading ? (
        <>
          <span className="btn__spinner" aria-hidden="true" />
          Загрузка…
        </>
      ) : (
        'Получить факт о котах'
      )}
    </button>
  )
}
