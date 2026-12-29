import { Link } from 'react-router-dom'

import Stats from './Stats'

function Service({ icon, label, link }) {
  return (
    <Link className="service" to={link}>
      <span>↗</span>
      <img src={'/images/' + icon + '.png'} alt="" />
      {label}
    </Link>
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
            <Link className="button" to="/about">
              Learn More
            </Link>
            <Link className="button purple" to="#properties">
              Browse Properties
            </Link>
          </div>
          <Stats />
        </div>
        <div className="photo">
          <img className="hero-image" src="/images/hero.png" alt="Blue glass towers" />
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
