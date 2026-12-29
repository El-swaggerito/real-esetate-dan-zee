export default function Header({ about }) {

  return (
    <header id="home">
      <div className="container navigation">
        <a href="/">
          <img className="logo" src="/images/logo.png" alt="Estatein" />
        </a>
        <nav>
          <a className={about ? '' : 'button'} href="/">
            Home
          </a>
          <a className={about ? 'button' : ''} href="/about">
            About Us
          </a>
          <a href="/#properties">Properties</a>
          <a href="/#services">Services</a>
        </nav>
        <a className="button" href="#contact">
          Contact Us
        </a>
      </div>
    </header>
  )
}
