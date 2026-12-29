export default function Question({ title, description, children }) {
  return (
    <article className="question">
      <h3>{title}</h3>
      <p>{description}</p>
      <details>
        <summary className="button">Read More</summary>
        <p>{children}</p>
      </details>
    </article>
  )
}
