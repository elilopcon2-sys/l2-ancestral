import React, { useContext, useState } from "react"
import ItemVariants from './ItemVariants'
import ItemCount from "./ItemCount"
import { CartContex } from "../../contex/CartContex"
import { toast } from "react-toastify"


const ItemDetail = ({ product }) => {
 const [selectedAroma, setSelectedAroma] = useState(null)
 const [selectedColor, setSelectedColor] = useState(null)
 const [quantity, setQuantity] = useState(1)
 const { addProduct } = useContext(CartContex)

 const handleAddToCart = () => {
  
    if (product.variants?.aromas && !selectedAroma) {
        alert("Debes seleccionar un aroma.")
        return
    }

    if (product.variants?.colors && !selectedColor) {
        alert("Debes seleccionar un color.")
        return
    }

    const productToCart = {
    id: product.id,
    name: product.name,
    image: product.image,
    price: product.price,
    aroma: selectedAroma,
    color: selectedColor,
    quantity
    }   
        addProduct(productToCart)
        toast.success(`${product.name} agregado al carrito 🕯️`)
}
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 gap-12">

          <div>

              <img
                  src={product.image}
                  alt={product.name}
                  className="
                      w-full
                      h-[600px]
                      object-cover
                      rounded-xl
                  "
              />

          </div>

          <div>

              <h1
                  className="
                      text-4xl
                      font-serif
                      text-[#3b2a24]
                  "
              >
                  {product.name}
              </h1>

              <p
                  className="
                      mt-4
                      text-gray-700
                  "
              >
                  {product.description}
              </p>

              <ItemVariants
                  variants={product.variants}
                  selectedAroma={selectedAroma}
                  setSelectedAroma={setSelectedAroma}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
              />

              <ItemCount
                  quantity={quantity}
                  setQuantity={setQuantity}
              />

              <button
                  onClick={handleAddToCart}
                  className="
                      mt-8
                      w-full
                      bg-[#3b2a24]
                      text-white
                      py-3
                      uppercase
                      tracking-widest
                      hover:bg-[#56413a]
                      transition
                  "
              >
                  Agregar al carrito
              </button>

              <p
                  className="
                      mt-4
                      text-xl
                      text-[#3b2a24]
                  "
              >
                  ${product.price.toLocaleString("es-CO")} COP
              </p>

          </div>

      </div>

    </section>
  )
}


export default ItemDetail