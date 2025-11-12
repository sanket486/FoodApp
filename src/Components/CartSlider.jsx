import React, { useContext } from 'react'
import { DataContext } from './userContext'
import { FiX } from 'react-icons/fi'

const CartSlider = ({ open, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useContext(DataContext)

  
  const subtotal = getCartTotal();
  const gstAmount = parseFloat((subtotal * 0.18).toFixed(2));
  const totalPayable = parseFloat((subtotal + gstAmount).toFixed(2));

  return (
    <div className={`fixed top-20 right-0 bottom-0 w-full md:w-96 bg-white shadow-2xl transform transition-transform duration-300 z-50 flex flex-col ${open ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="text-lg font-semibold">Your Cart</h3>
        <button onClick={onClose} aria-label="close cart" className="p-2 rounded hover:bg-gray-100">
          <FiX size={20} />
        </button>
      </div>

  <div className="p-4 overflow-y-auto flex-1">
        {cartItems.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">Your cart is empty</div>
        ) : (
          cartItems.map(item => (
            <div key={item.id} className="flex gap-3 items-center mb-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="flex justify-between items-center mt-1">
                  <div className="text-sm text-gray-600">₹{item.price} × {item.quantity}</div>
                  <div className="text-sm font-medium">₹{item.price * item.quantity}</div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 border rounded">-</button>
                  <div className="px-2">{item.quantity}</div>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 border rounded">+</button>
                  <button onClick={() => removeFromCart(item.id)} className="ml-3 text-sm text-red-600">Remove</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t">
        <div className="flex justify-between items-center mb-2">
          <div className="text-gray-700">Items ({cartItems.reduce((total, item) => total + item.quantity, 0)} items)</div>
          <div className="text-gray-800 font-medium">₹{subtotal.toFixed(2)}</div>
        </div>
        <div className="flex justify-between items-center text-sm mb-3">
          <div className="text-gray-600">GST (18%)</div>
          <div className="text-gray-800">₹{gstAmount.toFixed(2)}</div>
        </div>
        <div className="border-t pt-3 flex justify-between items-center">
          <div className="text-gray-900 font-medium">Total Payable</div>
          <div className="text-xl font-semibold">₹{totalPayable.toFixed(2)}</div>
        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded mt-4 hover:bg-green-700 transition-colors">
          Pay ₹{totalPayable.toFixed(2)}
        </button>
      </div>
    </div>
  )
}

export default CartSlider
