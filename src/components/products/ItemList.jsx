import React from 'react'
import Item from './Item'


const ItemList = ({ products }) => {

  return (

    <section
      id="products"
      className="py-20"
    >

      <div className="text-center mb-12">

        <span
          className="
            text-[#7d8b72]
            uppercase
            tracking-[0.25em]
            text-xs
          "
        >
          Descubre
        </span>

        <h2
          className="
            text-4xl
            font-serif
            text-[#3b2a24]
            mt-2
          "
        >
          Nuestra colección
        </h2>

      </div>

      <div
        className="
          w-full
          max-w-6xl
          mx-auto
          px-6
          grid
          grid-cols-3
          gap-14
        "
      >

        {
          products.map((product) => (
            <Item
              key={product.id}
              product={product}
            />
          ))
        }

      </div>

    </section>

  )
}

export default ItemList