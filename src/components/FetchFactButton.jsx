// Кнопка вызова API: на время запроса блокируется.
export default function FetchFactButton({ onClick, loading }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={onClick}
      disabled={loading}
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
