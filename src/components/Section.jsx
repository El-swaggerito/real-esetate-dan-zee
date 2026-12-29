import { useState } from 'react'

export default function Section({ id, title, description, button, children }) {
  const [index, setIndex] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const cards = children.slice(index).concat(children.slice(0, index))

  function toggleAll() {
    setIndex(0)
    setShowAll(!showAll)
  }

  return (
    <section className="container section" id={id}>
      <div className="heading">
        <div>
          <img className="sparkles" src="/images/sparkles.png" alt="" />
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        {button && (
          <button className="button" onClick={toggleAll}>
            {showAll ? 'Show Less' : button}
          </button>
        )}
      </div>
      <div className={showAll ? 'cards expanded' : 'cards'}>{cards}</div>
      {!showAll && (
        <div className="pager">
          <span aria-live="polite">
            <b>0{index + 1}</b> of {children.length}
          </span>
          <button aria-label="Previous" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            ←
          </button>
          <button
            aria-label="Next"
            disabled={index === children.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            →
          </button>
        </div>
      )}
    </section>
  )
}
