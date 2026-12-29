import { useState } from 'react'

export default function Header() {

  return (
    <header id="home">
      <div className="container navigation">
        <a href="#home">
          <img className="logo" src="/images/logo.png" alt="Estatein" />
        </a>
        <nav>
          <a className="button" href="#home">
            Home
          </a>
          <a href="#about">About Us</a>
          <a href="#properties">Properties</a>
          <a href="#services">Services</a>
        </nav>
        <a className="button" href="#contact">
          Contact Us
        </a>
      </div>
    </header>
  )
}
