import React, { useState } from 'react'
import Home from './Components/Home.jsx'
import CartSlider from './Components/CartSlider.jsx'


const App = () => {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <div>
      <Home onToggleCart={() => setCartOpen(v => !v)} cartOpen={cartOpen} />
      <CartSlider open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

export default App