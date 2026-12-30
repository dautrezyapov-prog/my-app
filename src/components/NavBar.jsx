import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectCurrentUser } from '../slices/authSlice.js'

const LINKS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/facts', label: 'Факты (только для своих)' },
  { to: '/login', label: 'Вход' },
  { to: '/register', label: 'Регистрация' },
]

// Верхнее меню: ссылки маршрутов + состояние авторизации.
export default function NavBar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectCurrentUser)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand navbar-light bg-light border-bottom">
      <div className="container">
        <span className="navbar-brand mb-0 h1">🐱 Cat Facts App</span>

        <ul className="navbar-nav flex-row gap-3">
          {LINKS.map(({ to, label, end }) => (
            <li className="nav-item" key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? 'nav-link active fw-semibold' : 'nav-link'
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <span className="navbar-text ms-auto small">
          {user ? (
            <>
              <span className="me-2">{user.username}</span>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={handleLogout}
              >
                Выйти
              </button>
            </>
          ) : (
            <em className="text-secondary">гость</em>
          )}
        </span>
      </div>
    </nav>
  )
}
