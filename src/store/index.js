import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../slices/authSlice.js'
import catFactsReducer from '../slices/catFactsSlice.js'

// auth — демо-авторизация, facts — состояние запроса фактов.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    facts: catFactsReducer,
  },
})
