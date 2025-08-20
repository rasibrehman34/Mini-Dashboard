import { useState } from 'react'
import './product.css'

function App() {

  const productDetails = [
    {
      id: 1,
      item: "src/assets/1.jpg",
      name: "Head Phone",
      price: "$ 2400"
    },
    {
      id: 2,
      item: "src/assets/2.jpg",
      name: "Lip Stick",
      price: "$ 1800"
    },
    {
      id: 3,
      item: "src/assets/3.jpg",
      name: "Hoddie",
      price: "$ 5500"
    },
    {
      id: 4,
      item: "src/assets/1.jpg",
      name: "Head Phone",
      price: "$ 2400"
    },
  ]

  return (
    <>
        <nav><h2 className='prdh2'>Product List App</h2></nav>
        <div key={productDetails.id} className="productContainer">
          {productDetails.map((e) => (
            <div className="prdCard">
              <img className='prdImg' src={e.item} alt="" />
              <div className="prdDetails">
                <h3 className='prdH3'>{e.name}</h3>
                <h3 className='price'>{e.price}</h3>
              </div>
            </div>
          ))}
        </div>

     

    </>
  )
}

export default App
