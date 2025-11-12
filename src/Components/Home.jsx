import React, { useState } from 'react'
import Navbar from './Navbar'
import Categories from './category.jsx'
import Card from './Card.jsx'
import { food_items } from '../food.js'
import Footer from './Footer.jsx'

const Home = ({ onToggleCart, cartOpen }) => {
  const [selected, setSelected] = useState('all')
  const [searchText, setSearchText] = useState('')
  
  const normalize = (name) => name.toLowerCase().replace(/-/g, '_')
  
  // Filter food items based on search and category
  const displayed = food_items.filter(item => {
    // Only apply search if there's actual search text
    if (searchText.trim() === '') {
      return selected === 'all' || item.food_category === selected;
    }
    
    const search = searchText.toLowerCase().trim();
    const name = item.food_name.toLowerCase();
    const category = item.food_category.toLowerCase();
    const type = item.food_type.toLowerCase();
    
    // Check if matches search
    const matchesSearch = 
      name.includes(search) || 
      category.includes(search) || 
      type.includes(search);

    // Check if matches category filter
    const matchesCategory = selected === 'all' || category === selected;
    
    return matchesSearch && matchesCategory;
  })

  return (
    <div className='bg-slate-200 w-full min-h-screen pt-[100px]'>
  <Navbar searchText={searchText} onSearchChange={setSearchText} onToggleCart={onToggleCart} cartOpen={cartOpen} />

      <div className='flex flex-wrap justify-center items-center gap-8'>
        {Categories.map((item) => {
          const key = normalize(item.name)
          const active = key === selected
          return (
            <button
              key={item.id}
              onClick={() => setSelected(key)}
              className={
                `h-36 w-36 bg-white flex flex-col justify-center items-center gap-2 rounded-lg shadow-lg mt-8 text-gray-800 text-xl font-semibold hover:scale-105 duration-300 cursor-pointer ${active ? 'bg-gray-300 ring-2 ring-offset-2 ring-slate-700' : 'hover:bg-gray-300'}`
              }
            >
              {item.image}
              <span>{item.name}</span> 
            </button>
          )
        })}
      </div>

      {searchText && (
        <div className='text-center mt-4 text-gray-600'>
          {displayed.length === 0 ? (
            <p>No dishes found matching "{searchText}"</p>
          ) : (
            <p>Found {displayed.length} {displayed.length === 1 ? 'dish' : 'dishes'} matching "{searchText}"</p>
          )}
        </div>
      )}

      <div className='mt-8 flex flex-wrap justify-center items-start gap-6 px-8'>
        {displayed.map((item) => (
          <Card key={item.id} name={item.food_name} image={item.food_image} id={item.id} price={item.price} type={item.food_type} />
        ))}
      </div>

      <Footer />

    </div>
  )
}

export default Home