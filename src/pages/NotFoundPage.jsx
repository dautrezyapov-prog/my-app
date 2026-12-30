import { Link, useLocation } from 'react-router-dom'
import withPanel from '../hocs/withPanel.jsx'

function NotFoundBody() {
  const location = useLocation()

  return (
    <>
      <p className="text-secondary">
        Страница <code>{location.pathname}</code> не найдена. Возможно, кот сел на клавиатуру.
      </p>
      <p className="mb-0">
        <Link className="btn btn-primary" to="/">
          ← Вернуться на главную
        </Link>
      </p>
    </>
  )
}

const NotFoundPage = withPanel(NotFoundBody, { name: 'NotFoundPage' })

export default NotFoundPage
