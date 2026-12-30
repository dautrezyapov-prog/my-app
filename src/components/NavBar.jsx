import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectCurrentUser } from '../slices/authSlice.js'

const LINKS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/facts', label: 'Факты (только для своих)' },
  { to: '/login', label: 'Вход' },
  { to: '/register', label: 'Регистрация' },
]

/** Верхнее меню: ссылки маршрутизации + состояние демо-авторизации. */
export default function NavBar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectCurrentUser)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="nav">
      <span className="nav__brand">🐱 Cat Facts App</span>

      <ul className="nav__links">
        {LINKS.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'nav__link nav__link--active' : 'nav__link'
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      {user ? (
        <span className="nav__user">
          {user.username}
          <button type="button" className="nav__logout" onClick={handleLogout}>
            Выйти
          </button>
        </span>
      ) : (
        <span className="nav__user nav__user--guest">гость</span>
      )}
    </nav>
  )
}
