import { Link, Route, Routes } from 'react-router-dom'
import Register from './Register'

export default function ClickRegister() {
  return (
      <div>
      <nav>
        <Link to="/register">Register</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}
