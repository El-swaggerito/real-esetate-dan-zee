function Service({ icon, label, link }) {
  return (
    <a className="service" href={link}>
      <span>↗</span>
      <img src={'/images/' + icon + '.png'} alt="" />
      {label}
    </a>
  )
}

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <h1>Discover Your Dream Property with Estatein</h1>
          <p>
            Your journey to finding the perfect property begins here. Explore our listings to find
            the home that matches your dreams.
          </p>
          <div className="actions">
            <a className="button" href="#about">
              Learn More
            </a>
            <a className="button purple" href="#properties">
              Browse Properties
            </a>
          </div>
          <div className="stats">
            <div>
              <strong>200+</strong>Happy Customers
            </div>
            <div>
              <strong>10k+</strong>Properties For Clients
            </div>
            <div>
              <strong>16+</strong>Years of Experience
            </div>
          </div>
        </div>
        <div className="photo">
          <img className="hero-image" src="/images/hero.png" alt="Blue glass towers" />
          <a href="#properties">
            <img className="badge" src="/images/badge.png" alt="Discover your dream property" />
          </a>
        </div>
      </section>
      <section id="services">
        <Service icon="shop" label="Find Your Dream Home" link="#properties" />
        <Service icon="money" label="Unlock Property Value" link="#faq" />
        <Service icon="office" label="Effortless Property Management" link="#contact" />
        <Service icon="sun" label="Smart Investments, Informed Decisions" link="#about" />
      </section>
    </>
  )
}
