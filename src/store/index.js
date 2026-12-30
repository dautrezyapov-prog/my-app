import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../slices/authSlice.js'
import catFactsReducer from '../slices/catFactsSlice.js'

/**
 * Единый store приложения:
 * - auth — демо-авторизация (login / register / logout);
 * - facts — состояние запроса фактов о котах (данные живут в Redux, а не в useState).
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    facts: catFactsReducer,
  },
})
