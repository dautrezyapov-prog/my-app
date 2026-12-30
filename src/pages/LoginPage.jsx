import { submitLogin } from '../slices/authSlice.js'
import withPanel from '../hocs/withPanel.jsx'
import withAuthForm from '../hocs/withAuthForm.jsx'

// Страница входа = withPanel(withAuthForm(...)): вся механика в HOC.
const LoginBody = withAuthForm(submitLogin, {
  name: 'LoginBody',
  fields: [
    { key: 'username', label: 'Имя пользователя', autoComplete: 'username' },
    { key: 'password', label: 'Пароль', type: 'password', autoComplete: 'current-password' },
  ],
  submitLabel: 'Войти',
  // После входа вернуть гостя туда, откуда его снял requireAuth.
  getRedirectTo: (location) => location.state?.from?.pathname || '/facts',
  hintText: 'Нет аккаунта?',
  hintLink: { to: '/register', text: 'Зарегистрируйтесь', suffix: '— это демо, данные никуда не отправляются.' },})

const LoginPage = withPanel(LoginBody, { name: 'LoginPage' })

export default LoginPage
