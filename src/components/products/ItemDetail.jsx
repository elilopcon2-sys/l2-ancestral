import React, { useState } from 'react'
import ItemVariants from './ItemVariants'


const ItemDetail = ({ product }) => {
 const [selectedAroma, setSelectedAroma] = useState(null)
 const [selectedColor, setSelectedColor] = useState(null)
  return (
    <section className="py-16">

      <div className="max-w-6xl mx-auto px-6">

        <h1 className="
          text-4xl
          font-serif
          text-[#3b2a24]
        ">
          {product.name}
        </h1>


        <p className="
          mt-4
          text-gray-700
        ">
          {product.description}
        </p>
        
        <ItemVariants 
        variants={product.variants}
        selectedAroma={selectedAroma}
        setSelectedAroma={setSelectedAroma}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        />
        <p className="
          mt-4
          text-xl
          text-[#3b2a24]
        ">
          ${product.price.toLocaleString("es-CO")} COP
        </p>


      </div>

    </section>
  )
}


export default ItemDetail