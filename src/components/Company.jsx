export default function Company({ year, name, category, children }) {
  return (
    <article className="company">
      <div className="company-name">
        <div>
          <p>Since {year}</p>
          <h3>{name}</h3>
        </div>
        <button disabled className="button" title="Website unavailable">
          Visit Website
        </button>
      </div>
      <div className="company-info">
        <div>
          <p>
            <img src="/images/domain.png" alt="" />
            Domain
          </p>
          Commercial Real Estate
        </div>
        <div>
          <p>
            <img src="/images/category.png" alt="" />
            Category
          </p>
          {category}
        </div>
      </div>
      <div className="quote">
        <p>What They Said 🤗</p>
        {children}
      </div>
    </article>
  )
}
