import './card.css'
import heroImage from './assets/hero.png'

const cards = [
  {
    id: 1,
    name: 'Mia Chen',
    title: 'UI Designer',
    description: 'Builds polished, intuitive interfaces with a strong eye for detail.'
  },
  {
    id: 2,
    name: 'Liam Patel',
    title: 'Product Strategist',
    description: 'Turns ideas into user-friendly experiences with clear direction.'
  },
  {
    id: 3,
    name: 'Sofia Gomez',
    title: 'Frontend Developer',
    description: 'Creates smooth, responsive web experiences that feel effortless.'
  },
  {
    id: 4,
    name: 'Noah Brooks',
    title: 'Brand Designer',
    description: 'Shapes memorable visuals that connect stories with strong identity.'
  },
  {
    id: 5,
    name: 'Ava Singh',
    title: 'Motion Artist',
    description: 'Adds movement and personality to products with subtle animation.'
  },
  {
    id: 6,
    name: 'Ethan Cole',
    title: 'Creative Lead',
    description: 'Guides teams with bold thinking and calm, thoughtful execution.'
  }
]

function App() {
  return (
    <div className="card-page">
      <header className="page-header">
        <p className="eyebrow">Featured Team</p>
        <h1>Meet our creative crew</h1>
        <p className="page-intro">
          A collection of six polished profile cards with personality, purpose, and style.
        </p>
      </header>

      <section className="card-grid">
        {cards.map((card) => (
          <article className="profile-card" key={card.id}>
            <img src={heroImage} alt={card.name} className="profile-image" />
            <div className="profile-info">
              <h2>{card.name}</h2>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

export default App
