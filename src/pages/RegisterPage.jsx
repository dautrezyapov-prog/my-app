import { submitRegister } from '../slices/authSlice.js'
import withPanel from '../hocs/withPanel.jsx'
import withAuthForm from '../hocs/withAuthForm.jsx'

/**
 * Страница регистрации — тот же withAuthForm, что и вход: отличается только
 * список полей, подпись кнопки и подсказка. Вся механика формы общая.
 */
const RegisterBody = withAuthForm(submitRegister, {
  name: 'RegisterBody',
  fields: [
    { key: 'username', label: 'Имя пользователя (мин. 3 символа)', autoComplete: 'username' },
    { key: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
    { key: 'password', label: 'Пароль (мин. 4 символа)', type: 'password', autoComplete: 'new-password' },
    { key: 'passwordRepeat', label: 'Повторите пароль', type: 'password', autoComplete: 'new-password' },
  ],
  submitLabel: 'Зарегистрироваться',
  redirectTo: '/facts',
  hintText: 'Уже есть аккаунт?',
  hintLink: { to: '/login', text: 'Войдите', suffix: '— данные только демо и никуда не отправляются.' },
})

const RegisterPage = withPanel(RegisterBody, { name: 'RegisterPage' })

export default RegisterPage
