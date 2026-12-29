import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header id="home">
      <div className="container navigation">
        <Link to="/">
          <img className="logo" src="/images/logo.png" alt="Estatein" />
        </Link>
        <nav>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'button' : '')}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'button' : '')}>
            About Us
          </NavLink>
        </nav>
        <Link className="button" to="#contact">
          Contact Us
        </Link>
      </div>
    </header>
  )
}
