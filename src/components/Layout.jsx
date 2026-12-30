import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

// Общая разметка: navbar сверху, ниже — содержимое маршрута в контейнере.
export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <NavBar />
      <main className="flex-grow-1 py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
