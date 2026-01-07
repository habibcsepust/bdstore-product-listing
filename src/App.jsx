import { useState } from 'react'
import ProductData from './Component/ProductData.json';
import ProductListing from './Component/ProductListing.jsx';
import ClasComponent from './Component/ClassComponent.jsx';
import './App.css'

function App() {
  // console.log("ProductData: "+ProductData);
  let items = [];
  items = ProductData.map((item)=>(
  <ProductListing key={item.id} 
    title={item.title} 
    price = {item.price}
    description={item.description} 
    category = {item.category}
    image={item.image} 
    rate = {item.rating.rate}
    count = {item.rating.count}
  />))

  
  return (
    <div>
      <div className='allProduct'>
        {items}
      </div>
      <div className='classComponent'>
        <ClasComponent message="Hello Class Component" />
      </div>
    </div>
      
  )
}

export default App

