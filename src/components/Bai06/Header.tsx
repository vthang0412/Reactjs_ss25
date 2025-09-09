import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <nav className="menu">
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/product">
        Product
      </NavLink>
      <NavLink to="/detail">
        Detail
      </NavLink>
    </nav>
  );
}
