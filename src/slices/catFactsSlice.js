import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchRandomFact } from '../api/catFactApi.js'

/**
 * Запрос факта переехал в Redux: createAsyncThunk оборачивает
 * fetchRandomFact() из API-слоя и поддерживает отмену через abort controller
 * (условие dispatch-abortRejectWithValue).
 */
export const fetchCatFact = createAsyncThunk(
  'facts/fetchCatFact',
  async (url, { signal, rejectWithValue }) => {
    try {
      return await fetchRandomFact(url, { signal })
    } catch (error) {
      if (error?.name === 'AbortError') {
        throw error
      }
      return rejectWithValue(error)
    }
  },
)

const factsSlice = createSlice({
  name: 'facts',
  initialState: {
    loading: false,
    fact: null, // { fact, length } | null
    error: null, // ApiError | Error | null
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatFact.pending, (state) => {
        state.loading = true
        state.fact = null
        state.error = null
      })
      .addCase(fetchCatFact.fulfilled, (state, action) => {
        state.loading = false
        state.fact = action.payload
        state.error = null
      })
      .addCase(fetchCatFact.rejected, (state, action) => {
        if (action.meta.aborted) {
          return
        }
        state.loading = false
        state.fact = null
        state.error = action.payload ?? new Error(action.error?.message || 'Неизвестная ошибка.')
      })
  },
})

export const selectFactsState = (state) => state.facts

export default factsSlice.reducer
