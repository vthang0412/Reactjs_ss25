import { Link, Route, Routes } from 'react-router-dom'
import Login from './Login'

export default function ClickLogin() {
  return (
    <div>
      <nav>
        <Link to="/login">Login</Link>
        
      </nav>

      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}
