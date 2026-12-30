import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../slices/authSlice.js'
import withPanel from '../hocs/withPanel.jsx'

function HomeBody() {
  const user = useSelector(selectCurrentUser)

  return (
    <>
      <ul className="home__links">
        <li>
          <Link className="home__link" to="/facts">
            /facts — панель фактов о котах (доступна только после входа)
          </Link>
        </li>
        <li>
          <Link className="home__link" to="/login">
            /login — страница входа
          </Link>
        </li>
        <li>
          <Link className="home__link" to="/register">
            /register — страница регистрации
          </Link>
        </li>
        <li>
          <Link className="home__link" to="/any-typo">
            /any-typo — страница 404
          </Link>
        </li>
      </ul>
      <p className="hint">
        {user
          ? `Вы вошли как ${user.username} — все страницы доступны.`
          : 'Состояние авторизации живёт в Redux (authSlice).'}
      </p>
    </>
  )
}

/**
 * Главная построена на том же HOC withPanel, что и фактовые страницы:
 * каркас панели не дублируется, отличаются только title/subtitle и контент.
 */
const HomePage = withPanel(HomeBody, { name: 'HomePage' })

export default HomePage
