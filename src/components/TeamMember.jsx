export default function TeamMember({ photo, name, role }) {
  return (
    <article className="member">
      <img className="portrait" src={'/images/' + photo + '.png'} alt={name} />
      <h3>{name}</h3>
      <p>{role}</p>
      <a className="hello" href="#contact" aria-label={'Say hello to ' + name}>
        Say Hello 👋
        <img src="/images/message.png" alt="" />
      </a>
    </article>
  )
}
