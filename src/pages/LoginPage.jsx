import { submitLogin } from '../slices/authSlice.js'
import withPanel from '../hocs/withPanel.jsx'
import withAuthForm from '../hocs/withAuthForm.jsx'

/**
 * Страница входа = два HOC поверх описания формы:
 * withAuthForm отдаёт каркас формы, Redux-механику и редиректы,
 * withPanel — каркас панели с заголовком.
 */
const LoginBody = withAuthForm(submitLogin, {
  name: 'LoginBody',
  fields: [
    { key: 'username', label: 'Имя пользователя', autoComplete: 'username' },
    { key: 'password', label: 'Пароль', type: 'password', autoComplete: 'current-password' },
  ],
  submitLabel: 'Войти',
  // Гостя, которого requireAuth скинул на /login, после входа возвращаем туда,
  // откуда он шёл (location.state.from), а не на /facts.
  getRedirectTo: (location) => location.state?.from?.pathname || '/facts',
  hintText: 'Нет аккаунта?',
  hintLink: { to: '/register', text: 'Зарегистрируйтесь', suffix: '— это демо, данные никуда не отправляются.' },})

const LoginPage = withPanel(LoginBody, { name: 'LoginPage' })

export default LoginPage
