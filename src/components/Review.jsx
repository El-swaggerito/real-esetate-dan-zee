export default function Review({ title, name, photo, state, children }) {
  return (
    <article className="review">
      <div className="stars" aria-label="5 stars">
        {[1, 2, 3, 4, 5].map((number) => (
          <img key={number} src="/images/star.png" alt="" />
        ))}
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
      <div className="client">
        <img src={'/images/' + photo + '.png'} alt="" />
        <div>
          {name}
          <p>USA, {state}</p>
        </div>
      </div>
    </article>
  )
}
