import React, { createContext, useState } from 'react'

const DataContext = createContext();

const UserContext = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  
  // Add item to cart
  const addToCart = (item) => {
    setCartItems(prev => {
      const exists = prev.find(x => x.id === item.id)
      if (exists) {
        // Increase quantity if item exists
        return prev.map(x => 
          x.id === item.id 
            ? {...x, quantity: x.quantity + 1}
            : x
        )
      }
      // Add new item with quantity 1
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId))
  }

  // Update item quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId)
      return
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  // Get cart total
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }
  
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartTotal
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}

export { DataContext }
export default UserContext