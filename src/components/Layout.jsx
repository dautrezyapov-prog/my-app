import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

/** Общая разметка приложения: меню сверху, затем содержимое маршрута. */
export default function Layout() {
  return (
    <div className="layout">
      <NavBar />
      <main className="layout__content">
        <Outlet />
      </main>
    </div>
  )
}
