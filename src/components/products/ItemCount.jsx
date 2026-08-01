import React from 'react'

const ItemCount = ({
  quantity,
  setQuantity
}) => {


  const increase = () => {
    setQuantity(quantity + 1)
  }


  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }


  return (

    <div className="mt-10">

      <h3
        className="
          font-serif
          text-lg
          text-[#3b2a24]
          mb-4
        "
      >
        Cantidad
      </h3>


      <div className="flex items-center gap-4">

        <button
          onClick={decrease}
          className="
            w-10
            h-10
            border
            border-[#d9c8b3]
            text-xl
            text-[#3b2a24]
            hover:bg-[#f7f1e8]
            transition
          "
        >
          −
        </button>


        <span
          className="
            w-10
            text-center
            text-lg
            font-medium
            text-[#3b2a24]
          "
        >
          {quantity}
        </span>


        <button
          onClick={increase}
          className="
            w-10
            h-10
            border
            border-[#d9c8b3]
            text-xl
            text-[#3b2a24]
            hover:bg-[#f7f1e8]
            transition
          "
        >
          +
        </button>

      </div>


      
    </div>

  )
}

export default ItemCount