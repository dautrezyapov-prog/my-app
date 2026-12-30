import { Link, useLocation } from 'react-router-dom'
import withPanel from '../hocs/withPanel.jsx'

function NotFoundBody() {
  const location = useLocation()

  return (
    <>
      <p className="hint">
        Страница <code>{location.pathname}</code> не найдена. Возможно, кот сел на клавиатуру.
      </p>
      <p>
        <Link className="home__link" to="/">
          ← Вернуться на главную
        </Link>
      </p>
    </>
  )
}

const NotFoundPage = withPanel(NotFoundBody, { name: 'NotFoundPage' })

export default NotFoundPage
