import { useState } from 'react'
import ProductData from './Component/ProductData.json';
import ProductListing from './Component/ProductListing.jsx';
import './App.css'

function App() {
  // console.log("ProductData: "+ProductData);
  const [count, setCount] = useState(0)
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
      <div className='allProduct'>
        {items}
      </div>
  )
}

export default App
