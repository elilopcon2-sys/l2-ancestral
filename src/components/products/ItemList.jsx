import React from 'react'
import Item from './Item'


const ItemList = ({ products }) => {

  return (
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
        products.map((product)=>(
          <Item
            key={product.id}
            product={product}
          />
        ))
      }

    </div>
  )
}

export default ItemList