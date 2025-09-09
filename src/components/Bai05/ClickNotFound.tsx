import { Link, Route, Routes } from 'react-router-dom'
import About from '../Bai01_Bai02/About'
import Home from '../Bai01_Bai02/Home'
import Notfound from './Notfound'

export default function ClickNotFound() {
  return (
      <div>
      <nav>
        <Link to="/">Home</Link> 
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="" element={<About />} />
        
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  )
}
