import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Bai01_Bai02/Home";
import About from "./components/Bai01_Bai02/About";
import Contact from "./components/Bai01_Bai02/Contact";
import ClickLogin from "./components/Bai03/ClickLogin";
import ClickRegister from "./components/Bai04/ClickRegister";
import ClickNotFound from "./components/Bai05/ClickNotFound";
import AppRoutes from "./components/Bai06/AppRoutes";
import Header from "./components/Bai06/Header";
function App() {

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/about" element = {<About/>}/>
        <Route path="/contact" element = {<Contact/>}/>
      </Routes>

      <ClickLogin/>

      <ClickRegister/>

      <ClickNotFound/>

      <Header />
      <AppRoutes />
    </>
  )
}

export default App
