import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../slices/authSlice.js'

/**
 * HOC доступа: пускает только авторизованных, гостя уводит на /login
 * и передаёт location.state.from, чтобы вернуть его после входа.
 *
 * @param {Function} Wrapped - защищаемая страница.
 * @param {Object} [options]
 * @param {string} [options.name] - имя для devtools / Fast Refresh.
 */
export default function requireAuth(Wrapped, { name } = {}) {
  function RequireAuthHOC(props) {
    const user = useSelector(selectCurrentUser)
    const location = useLocation()

    if (!user) {
      return <Navigate to="/login" state={{ from: location }} replace />
    }

    return <Wrapped {...props} />
  }

  RequireAuthHOC.displayName = name || `requireAuth(${Wrapped.displayName || Wrapped.name || 'Component'})`
  return RequireAuthHOC
}
