import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../slices/authSlice.js'
import withPanel from '../hocs/withPanel.jsx'

function HomeBody() {
  const user = useSelector(selectCurrentUser)

  return (
    <>
      <ul className="list-unstyled d-flex flex-column gap-2">
        <li>
          <Link className="link-primary" to="/facts">
            /facts — панель фактов о котах (доступна только после входа)
          </Link>
        </li>
        <li>
          <Link className="link-primary" to="/login">
            /login — страница входа
          </Link>
        </li>
        <li>
          <Link className="link-primary" to="/register">
            /register — страница регистрации
          </Link>
        </li>
        <li>
          <Link className="link-primary" to="/any-typo">
            /any-typo — страница 404
          </Link>
        </li>
      </ul>
      <p className="text-secondary small mb-0">
        {user
          ? `Вы вошли как ${user.username} — все страницы доступны.`
          : 'Состояние авторизации живёт в Redux (authSlice).'}
      </p>
    </>
  )
}

const HomePage = withPanel(HomeBody, { name: 'HomePage' })

export default HomePage
