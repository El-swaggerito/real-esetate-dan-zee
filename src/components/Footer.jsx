import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <section id="about">
        <div className="container heading">
          <div>
            <h2>Start Your Real Estate Journey Today</h2>
            <p>
              Your dream property is just a click away. Whether you're looking for a new home, a
              strategic investment, or expert real estate advice, Estatein is here to assist you
              every step of the way. Take the first step towards your real estate goals and explore
              our available properties or get in touch with our team for personalized assistance.
            </p>
          </div>
          <Link className="button purple" to="/#properties">
            Explore Properties
          </Link>
        </div>
      </section>
      <div id="contact" className="container">
        <div>
          <img className="logo" src="/images/footer-logo.png" alt="Estatein" />
          <form
            onSubmit={(event) => {
              event.preventDefault()
              alert('Preview only. Email delivery is not connected.')
            }}
          >
            <img src="/images/mail.png" alt="" />
            <input type="email" required placeholder="Enter Your Email" aria-label="Email" />
            <button aria-label="Submit email">
              <img src="/images/send.png" alt="" />
            </button>
          </form>
        </div>
        <div className="links">
          <div>
            <Link to="/">Home</Link>
            <Link to="/#home">Hero Section</Link>
            <Link to="/#reviews">Testimonials</Link>
            <Link to="/#faq">FAQ’s</Link>
          </div>
          <div>
            <Link to="/about">About Us</Link>
            <Link to="/about#journey">Our Story</Link>
            <Link to="/about#achievements">Our Works</Link>
            <Link to="/about#steps">How It Works</Link>
            <Link to="/about#team">Our Team</Link>
            <Link to="/about#clients">Our Clients</Link>
          </div>
          <div>
            <Link to="#contact">Contact Us</Link>
            <Link to="#contact">Contact Form</Link>
            <span>Our Offices</span>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="container">
          <span>@2023 Estatein. All Rights Reserved.</span>
          <span>Terms &amp; Conditions</span>
          <div className="social">
            <img src="/images/facebook.png" alt="Facebook" />
            <img src="/images/linkedin.png" alt="LinkedIn" />
            <img src="/images/twitter.png" alt="Twitter" />
            <img src="/images/youtube.png" alt="YouTube" />
          </div>
        </div>
      </div>
    </footer>
  )
}
