import { createSlice } from '@reduxjs/toolkit'

/**
 * Демо-авторизация: «бэкенда» нет, поэтому пользователя валидируем на клиенте
 * и храним только { username } в памяти store (сбрасывается при перезагрузке).
 */
const MIN_PASSWORD_LENGTH = 4

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null, // { username } | null
    error: null, // текст ошибки для красной плашки формы
    pending: false,
  },
  reducers: {
    loginRequested(state) {
      state.pending = true
      state.error = null
    },
    loginSucceeded(state, action) {
      state.pending = false
      state.user = { username: action.payload }
      state.error = null
    },
    loginFailed(state, action) {
      state.pending = false
      state.error = action.payload
    },
    registerRequested(state) {
      state.pending = true
      state.error = null
    },
    registerSucceeded(state, action) {
      state.pending = false
      state.user = { username: action.payload }
      state.error = null
    },
    logout(state) {
      state.user = null
      state.error = null
      state.pending = false
    },
  },
})

export const {
  loginRequested,
  loginSucceeded,
  loginFailed,
  registerRequested,
  registerSucceeded,
  logout,
} = authSlice.actions

/**
 * Т thunk-подобный экшен (без createAsyncThunk: сервера нет, только свои проверки).
 * Возвращает true/false — страницу это использует, чтобы сделать <Navigate>.
 */
export const submitLogin =
  ({ username, password }) =>
  (dispatch) => {
    dispatch(loginRequested())
    const login = (username || '').trim()
    if (login === '') {
      dispatch(loginFailed('Укажите имя пользователя.'))
      return false
    }
    if ((password || '').length < MIN_PASSWORD_LENGTH) {
      dispatch(loginFailed(`Пароль должен быть не короче ${MIN_PASSWORD_LENGTH} символов.`))
      return false
    }
    dispatch(loginSucceeded(login))
    return true
  }

export const submitRegister =
  ({ username, email, password, passwordRepeat }) =>
  (dispatch) => {
    dispatch(registerRequested())
    const login = (username || '').trim()
    if (login.length < 3) {
      dispatch(loginFailed('Имя пользователя — минимум 3 символа.'))
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) {
      dispatch(loginFailed('Похоже, e-mail указан некорректно.'))
      return false
    }
    if ((password || '').length < MIN_PASSWORD_LENGTH) {
      dispatch(loginFailed(`Пароль должен быть не короче ${MIN_PASSWORD_LENGTH} символов.`))
      return false
    }
    if (password !== passwordRepeat) {
      dispatch(loginFailed('Пароли не совпадают.'))
      return false
    }
    dispatch(registerSucceeded(login))
    return true
  }

export const selectAuth = (state) => state.auth
export const selectCurrentUser = (state) => state.auth.user

export default authSlice.reducer
