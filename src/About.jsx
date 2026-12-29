import Stats from './components/Stats'
import Section from './components/Section'
import TeamMember from './components/TeamMember'
import Company from './components/Company'
import './About.css'

const story =
  'Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.'

function Title({ title, children }) {
  return (
    <div className="about-title">
      <img className="sparkles" src="/images/sparkles.png" alt="" />
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  )
}

function Value({ icon, title, children }) {
  return (
    <div>
      <h3>
        <img src={'/images/' + icon + '.png'} alt="" />
        {title}
      </h3>
      <p>{children}</p>
    </div>
  )
}

function Step({ number, title, children }) {
  return (
    <div className="step">
      <span>Step {number}</span>
      <article>
        <h3>{title}</h3>
        <p>{children}</p>
      </article>
    </div>
  )
}

export default function About() {
  return (
    <main className="about-page">
      <section className="container" id="journey">
        <div>
          <img className="sparkles" src="/images/sparkles.png" alt="" />
          <h1>Our Journey</h1>
          <p>
            {story} Over the years, we've expanded our reach, forged valuable partnerships, and
            gained the trust of countless clients.
          </p>
          <Stats />
        </div>
        <img
          className="journey-photo"
          src="/images/journey.png"
          alt="A hand holding a model home"
        />
      </section>

      <section className="container values">
        <Title title="Our Values">{story}</Title>
        <div className="values-panel">
          <div className="value-row">
            <Value icon="trust" title="Trust">
              Trust is the cornerstone of every successful real estate transaction.
            </Value>
            <Value icon="excellence" title="Excellence">
              We set the bar high for ourselves. From the properties we list to the services we
              provide.
            </Value>
          </div>
          <div className="value-row">
            <Value icon="people" title="Client-Centric">
              Your dreams and needs are at the center of our universe. We listen, understand.
            </Value>
            <Value icon="trust" title="Our Commitment">
              We are dedicated to providing you with the highest level of service, professionalism,
              and support.
            </Value>
          </div>
        </div>
      </section>

      <section className="container" id="achievements">
        <Title title="Our Achievements">{story}</Title>
        <div className="achievements">
          <article>
            <h3>3+ Years of Excellence</h3>
            <p>
              With over 3 years in the industry, we've amassed a wealth of knowledge and experience,
              becoming a go-to resource for all things real estate.
            </p>
          </article>
          <article>
            <h3>Happy Clients</h3>
            <p>
              Our greatest achievement is the satisfaction of our clients. Their success stories
              fuel our passion for what we do.
            </p>
          </article>
          <article>
            <h3>Industry Recognition</h3>
            <p>
              We've earned the respect of our peers and industry leaders, with accolades and awards
              that reflect our commitment to excellence.
            </p>
          </article>
        </div>
      </section>

      <section className="container" id="steps">
        <Title title="Navigating the Estatein Experience">
          At Estatein, we've designed a straightforward process to help you find and purchase your
          dream property with ease. Here's a step-by-step guide to how it all works.
        </Title>
        <div className="steps">
          <Step number="01" title="Discover a World of Possibilities">
            Your journey begins with exploring our carefully curated property listings. Use our
            intuitive search tools to filter properties based on your preferences, including
            location, type, size, and budget.
          </Step>
          <Step number="02" title="Narrowing Down Your Choices">
            Once you've found properties that catch your eye, save them to your account or make a
            shortlist. This allows you to compare and revisit your favorites as you make your
            decision.
          </Step>
          <Step number="03" title="Personalized Guidance">
            Have questions about a property or need more information? Our dedicated team of real
            estate experts is just a call or message away.
          </Step>
          <Step number="04" title="See It for Yourself">
            Arrange viewings of the properties you're interested in. We'll coordinate with the
            property owners and accompany you to ensure you get a firsthand look at your potential
            new home.
          </Step>
          <Step number="05" title="Making Informed Decisions">
            Before making an offer, our team will assist you with due diligence, including property
            inspections, legal checks, and market analysis. We want you to be fully informed and
            confident in your choice.
          </Step>
          <Step number="06" title="Getting the Best Deal">
            We'll help you negotiate the best terms and prepare your offer. Our goal is to secure
            the property at the right price and on favorable terms.
          </Step>
        </div>
      </section>

      <section className="container" id="team">
        <Title title="Meet the Estatein Team">
          At Estatein, our success is driven by the dedication and expertise of our team. Get to
          know the people behind our mission to make your real estate dreams a reality.
        </Title>
        <div className="team">
          <TeamMember photo="max" name="Max Mitchell" role="Founder" />
          <TeamMember photo="sarah" name="Sarah Johnson" role="Chief Real Estate Officer" />
          <TeamMember photo="david" name="David Brown" role="Head of Property Management" />
          <TeamMember photo="michael" name="Michael Turner" role="Legal Counsel" />
        </div>
      </section>

      <Section
        id="clients"
        title="Our Valued Clients"
        description="At Estatein, we have had the privilege of working with a diverse range of clients across various industries. Here are some of the clients we've had the pleasure of serving"
      >
        <Company year="2019" name="ABC Corporation" category="Luxury Home Development">
          Estatein's expertise in finding the perfect office space for our expanding operations was
          invaluable. They truly understand our business needs.
        </Company>
        <Company year="2018" name="GreenTech Enterprises" category="Retail Space">
          Estatein's ability to identify prime retail locations helped us expand our brand presence.
          They are a trusted partner in our growth.
        </Company>
      </Section>
    </main>
  )
}
