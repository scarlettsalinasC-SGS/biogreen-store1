import { useState } from 'react'
import { products } from './data/products'
import './styles.css'

export default function App() {
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')

  const categories = ['Todos', ...new Set(products.map(p => p.category))]

  const filtered = products.filter(p =>
    (category === 'Todos' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const add = (p) => setCart([...cart, p])
  const remove = (i) => {
    const copy = [...cart]
    copy.splice(i, 1)
    setCart(copy)
  }

  const total = cart.reduce((a, b) => a + b.price, 0)

  const buy = () => {
    const msg =
      'Hola quiero comprar:%0A' +
      cart.map(p => `- ${p.name} $${p.price}`).join('%0A') +
      `%0ATotal: $${total}`

    window.open(`https://wa.me/56928153439?text=${msg}`, '_blank')
  }

  return (
    <div className='app'>
      <header className='header'>
        <h1>🌿 Biogreen Store</h1>
      </header>

      <input
        className='search'
        placeholder='Buscar...'
        onChange={e => setSearch(e.target.value)}
      />

      <div className='categories'>
        {categories.map(c => (
          <button key={c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className='grid'>
        {filtered.map(p => (
          <div className='card' key={p.id}>
            <img src={p.image} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => add(p)}>Agregar</button>
          </div>
        ))}
      </div>

      <div className='cart'>
        <h2>Carrito</h2>

        {cart.map((p, i) => (
          <div key={i}>
            {p.name}
            <button onClick={() => remove(i)}>X</button>
          </div>
        ))}

        <h3>Total: ${total}</h3>

        {cart.length > 0 && (
          <button className='buy' onClick={buy}>
            Comprar WhatsApp
          </button>
        )}
      </div>
    </div>
  )
}
