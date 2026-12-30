import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import FactsPage from './pages/FactsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import './App.css'

/**
 * Таблица маршрутов. Макет (меню + <Outlet>) общий для всех страниц;
 * /demo — старый «одностраничный» вид, сохранён как /demo.
 */
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage title="Cat Facts App" subtitle="Роутинг, Redux и HOC поверх прежней панели фактов." />} />
        <Route path="facts" element={<FactsPage />} />
        <Route
          path="login"
          element={<LoginPage title="Вход" subtitle="Демо-логин: любое непустое имя и пароль от 4 символов." />}
        />
        <Route
          path="register"
          element={<RegisterPage title="Регистрация" subtitle="Заполните форму — проверка локальная, без бэкенда." />}
        />
        <Route path="demo" element={<Navigate to="/facts" replace />} />
        <Route path="404" element={<NotFoundPage title="Страница не найдена" subtitle="404" />} />
        <Route path="*" element={<NotFoundPage title="Страница не найдена" subtitle="Такого маршрута нет — проверьте адрес." />} />
      </Route>
    </Routes>
  )
}

export default App
