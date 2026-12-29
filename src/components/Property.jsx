import { useRef } from 'react'

export default function Property({ name, image, description, beds, baths }) {
  const details = useRef(null)
  function openDetails() {
    details.current.showModal()
  }

  return (
    <article className="property">
      <img className="house" src={'/images/' + image + '.png'} alt={name} />
      <h3>{name}</h3>
      <p>
        {description}...{' '}
        <button className="read" onClick={openDetails}>
          Read More
        </button>
      </p>
      <div className="features">
        <span>
          <img src="/images/bed.png" alt="" />
          {beds}-Bedroom
        </span>
        <span>
          <img src="/images/bath.png" alt="" />
          {baths}-Bathroom
        </span>
        <span>
          <img src="/images/building.png" alt="" />
          Villa
        </span>
      </div>
      <div className="price">
        <div>
          Price<h3>$550,000</h3>
        </div>
        <button className="button purple" onClick={openDetails}>
          View Property Details
        </button>
      </div>
      <dialog ref={details}>
        <img className="house" src={'/images/' + image + '.png'} alt="" />
        <h3>{name} · $550,000</h3>
        <p>{description}.</p>
        <button className="button" onClick={() => details.current.close()}>
          Close
        </button>
      </dialog>
    </article>
  )
}
