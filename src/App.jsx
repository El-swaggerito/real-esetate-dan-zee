import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import Property from './components/Property'
import Review from './components/Review'
import Question from './components/Question'
import Footer from './components/Footer'
import './App.css'
import About from './About'

export default function App() {
  useEffect(() => {
    const section = window.location.hash.slice(1)
    if (section) document.getElementById(section)?.scrollIntoView()
  }, [])

  if (window.location.pathname === '/about' || window.location.pathname === '/about/') {
    return (
      <>
        <Header about />
        <About />
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Section
          id="properties"
          title="Featured Properties"
          button="View All Properties"
          description='Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click "View Details" for more information.'
        >
          <Property
            image="villa"
            name="Seaside Serenity Villa"
            beds="4"
            baths="3"
            description="A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood"
          />
          <Property
            image="apartment"
            name="Metropolitan Haven"
            beds="2"
            baths="2"
            description="A chic and fully-furnished 2-bedroom apartment with panoramic city views"
          />
          <Property
            image="tower"
            name="Rustic Retreat Cottage"
            beds="3"
            baths="3"
            description="An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community"
          />
        </Section>
        <Section
          id="reviews"
          title="What Our Clients Say"
          button="View All Testimonials"
          description="Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs."
        >
          <Review title="Exceptional Service!" photo="wade" name="Wade Warren" state="California">
            Our experience with Estatein was outstanding. Their team's dedication and
            professionalism made finding our dream home a breeze. Highly recommended!
          </Review>
          <Review
            title="Efficient and Reliable"
            photo="emelie"
            name="Emelie Thomson"
            state="Florida"
          >
            Estatein provided us with top-notch service. They helped us sell our property quickly
            and at a great price. We couldn't be happier with the results.
          </Review>
          <Review title="Trusted Advisors" photo="john" name="John Mans" state="Nevada">
            The Estatein team guided us through the entire buying process. Their knowledge and
            commitment to our needs were impressive. Thank you for your support!
          </Review>
        </Section>
        <Section
          id="faq"
          title="Frequently Asked Questions"
          button="View All FAQ’s"
          description="Find answers to common questions about Estatein's services, property listings, and the real estate process. We're here to provide clarity and assist you every step of the way."
        >
          <Question
            title="How do I search for properties on Estatein?"
            description="Learn how to use our user-friendly search tools to find properties that match your criteria."
          >
            Open Featured Properties and use the arrows to browse. Select View Property Details to
            see a larger photo and the asking price.
          </Question>
          <Question
            title="What documents do I need to sell my property through Estatein?"
            description="Find out about the necessary documentation for listing your property with us."
          >
            Ask your agent for a checklist for your area. Have your proof of ownership and recent
            property records handy.
          </Question>
          <Question
            title="How can I contact an Estatein agent?"
            description="Discover the different ways you can get in touch with our experienced agents."
          >
            Choose Contact Us to find the email field at the bottom of this page.
          </Question>
        </Section>
      </main>
      <Footer />
    </>
  )
}
