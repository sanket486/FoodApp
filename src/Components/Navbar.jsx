import React, { useContext, useState, useEffect } from 'react'
import { IoFastFoodSharp } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { SiBigcartel } from "react-icons/si";
import { DataContext } from './userContext';

const Navbar = ({ searchText, onSearchChange, onToggleCart, cartOpen }) => {
  const { cartItems } = useContext(DataContext);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) { // Scrolling down & past 100px
        setVisible(false);
      } else { // Scrolling up or at top
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const handleSubmit = (e) => {
    e.preventDefault() 
  }

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 w-full h-[100px] text-white flex items-center justify-between px-12 bg-slate-800 shadow-lg transform transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className='h-12 w-12 bg-gray-500 rounded-md flex justify-center  items-center shadow-xl '>
        <IoFastFoodSharp size={30} />
      </div>

      <form onSubmit={handleSubmit} className='bg-gray-700 w-3/5 h-10 rounded-md flex items-center px-4 gap-2 shadow-xl border border-gray-600'>
        <IoSearch className='text-gray-300' />
        <input 
          type="text" 
          aria-label="search"
          value={searchText || ''}
          onChange={(e) => {
            const value = e.target.value;
            try { console.log('Navbar onChange ->', value) } catch (err) {}
            onSearchChange && onSearchChange(value);
          }}
          placeholder='Search dishes (e.g., chicken, veg, pasta)...' 
          className='w-full bg-transparent outline-none text-white placeholder-gray-400 focus:placeholder-gray-500'
        />
        
      </form>
      
  {!cartOpen && (
    <div onClick={() => onToggleCart && onToggleCart()} role="button" aria-label="open cart" className='h-10 w-10 bg-gray-500 rounded-md flex justify-center items-center drop-shadow-xl relative cursor-pointer hover:bg-gray-600 transition-colors'>
        {cartItems.length > 0 && (
          <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
            {cartItems.reduce((total, item) => total + item.quantity, 0)}
          </span>
        )}
        <SiBigcartel size={25} />
    </div>
  )}
    </div>
  )
}

export default Navbar