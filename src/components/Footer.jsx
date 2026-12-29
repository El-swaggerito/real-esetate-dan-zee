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
          <a className="button purple" href="/#properties">
            Explore Properties
          </a>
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
            <a href="/#home">Home</a>
            <a href="/#home">Hero Section</a>
            <a href="/#services">Features</a>
            <a href="/#properties">Properties</a>
            <a href="/#reviews">Testimonials</a>
            <a href="/#faq">FAQ’s</a>
          </div>
          <div>
            <a href="/about">About Us</a>
            <a href="/about#journey">Our Story</a>
            <a href="/about#achievements">Our Works</a>
            <a href="/about#steps">How It Works</a>
            <a href="/about#team">Our Team</a>
            <a href="/about#clients">Our Clients</a>
          </div>
          <div>
            <a href="/#properties">Properties</a>
            <a href="/#properties">Portfolio</a>
            <span>Categories</span>
          </div>
          <div>
            <a href="/#services">Services</a>
            <span>Valuation Mastery</span>
            <span>Strategic Marketing</span>
            <span>Negotiation Wizardry</span>
            <span>Closing Success</span>
            <a href="/#services">Property Management</a>
          </div>
          <div>
            <a href="#contact">Contact Us</a>
            <a href="#contact">Contact Form</a>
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
