// Кнопка вызова API: на время запроса блокируется.
export default function FetchFactButton({ onClick, loading }) {
  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={onClick}
      disabled={loading}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
          Загрузка…
        </>
      ) : (
        'Получить факт о котах'
      )}
    </button>
  )
}
