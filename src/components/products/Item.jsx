import React from 'react'
import { useNavigate } from "react-router-dom"

const Item = ({ product }) => {
 const navigate = useNavigate()
 
  return (
    <article
      className="
        group w-full
      "
    >
        <div
            className="
                h-80
                bg-[#d9c8b3]
                rounded-t-full
                flex
                items-center
                justify-center
                overflow-hidden
                transition
                duration-500
                group-hover:scale-[1.02]
            "
        >           
      
        <img
        src={product.image}
        alt={product.name}
        className="
            w-full
            h-72
            object-cover
            rounded-lg
        "
        />

      </div>
      <div className="pt-6 text-center">

        <span
            className="
            text-[#7d8b72]
            text-xs
            uppercase
            tracking-[0.25em]
            "
        >
            {product.category}
        </span>


        <h3
            className="
            mt-3
            text-2xl
            font-serif
            text-[#3b2a24]
            "
        >
            {product.name}
        </h3>


        <p
            className="
            mt-3
            text-[#3b2a24]
            "
        >
            ${product.price.toLocaleString("es-CO")} COP
        </p>


        <button
            onClick={() => navigate(`/product/${product.id}`)}
            className="
                mt-5
                text-sm
                uppercase
                tracking-widest
                text-[#3b2a24]
                border-b
                border-[#3b2a24]
            "
        >
            Ver producto
            </button>

        </div>    

    </article>
  )
}

export default Item