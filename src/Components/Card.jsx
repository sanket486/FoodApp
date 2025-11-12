import React, { useContext, useState } from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { DataContext } from './userContext';

const Card = ({name, image, id, price, type}) => {
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart, cartItems } = useContext(DataContext);
  
  const itemInCart = cartItems.find(item => item.id === id);
  
  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({ name, image, id, price, type });
    setTimeout(() => setIsAdding(false), 500); // Reset button after animation
  };

  return (
    <div className='h-[400px] w-80 bg-white px-4 py-4 rounded-lg shadow-lg flex flex-col justify-between gap-4 hover:-translate-x-1 duration-300 mb-6'>
        <div className='w-full h-[60%] overflow-hidden'>
            <img src={image} alt={name} className='w-full h-full object-cover rounded-lg' />
        </div>
        <div className='text-2xl font-semibold'>
            {name}
        </div>
        <div className='flex justify-between items-center text-gray-700 font-medium text-lg'>
            <div className='flex justify-center gap-2 items-center'>
              ₹{price}/- {type ==="veg" ? <LuLeafyGreen /> : <GiChickenOven />} <span>{type}</span>
            </div>
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`h-8 w-24 items-center flex justify-center ${
                itemInCart ? 'bg-green-600' : 'bg-red-800'
              } text-white px-2 rounded-lg text-sm hover:scale-90 duration-300`}
            >
              {itemInCart ? `Added (${itemInCart.quantity})` : 'Add +'}
            </button>
        </div>
    </div>
  ) 
}

export default Card 