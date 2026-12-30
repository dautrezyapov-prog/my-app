import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

// Общая разметка: меню сверху, ниже — содержимое маршрута.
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
