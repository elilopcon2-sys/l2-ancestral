import React, { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import ItemVariants from "./ItemVariants"
import ItemCount from "./ItemCount"
import { CartContex } from "../../contex/CartContex"
import { toast } from "react-toastify"

const ItemDetail = ({ product }) => {

    const navigate = useNavigate()

    const [selectedAroma, setSelectedAroma] = useState(null)
    const [selectedColor, setSelectedColor] = useState(null)
    const [quantity, setQuantity] = useState(1)
    const [addedToCart, setAddedToCart] = useState(false)

    const { addProduct } = useContext(CartContex)

    const handleAddToCart = () => {

        if (product.variants?.aromas && !selectedAroma) {

            toast.warning("Debes seleccionar un aroma.")
            return

        }

        if (product.variants?.colors && !selectedColor) {

            toast.warning("Debes seleccionar un color.")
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

        toast.success("Producto agregado al carrito.")

        setAddedToCart(true)

    }

    return (

        <section className="py-16">

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

                <div>

                    <img
                        src={product.image}
                        alt={product.name}
                        className="
                            w-full
                            rounded-3xl
                            object-cover
                            shadow-md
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

                    <p
                        className="
                            mt-6
                            text-3xl
                            font-semibold
                            text-[#3b2a24]
                        "
                    >
                        ${product.price.toLocaleString("es-CO")} COP
                    </p>

                    <p
                        className="
                            mt-2
                            text-sm
                            text-gray-500
                        "
                    >
                        Stock disponible: {product.stock} unidades
                    </p>

                    <ItemVariants
                        variants={product.variants}
                        selectedAroma={selectedAroma}
                        setSelectedAroma={setSelectedAroma}
                        selectedColor={selectedColor}
                        setSelectedColor={setSelectedColor}
                    />

                    {

                        !addedToCart ? (

                            <>

                                <ItemCount
                                    quantity={quantity}
                                    setQuantity={setQuantity}
                                    stock={product.stock}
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

                            </>

                        ) : (

                            <div

                                className="
                                    mt-10
                                    bg-[#f7f1e8]
                                    border
                                    border-[#d9c8b3]
                                    rounded-2xl
                                    p-6
                                    text-center
                                "

                            >

                                <h3

                                    className="
                                        text-[#7d8b72]
                                        text-xl
                                        font-semibold
                                    "

                                >

                                    ✅ Producto agregado al carrito

                                </h3>

                                <div

                                    className="
                                        flex
                                        justify-center
                                        gap-4
                                        mt-6
                                    "

                                >

                                    <button

                                        onClick={() => setAddedToCart(false)}

                                        className="
                                            px-6
                                            py-3
                                            border
                                            border-[#3b2a24]
                                            rounded-full
                                            hover:bg-[#f3ece2]
                                            transition
                                        "

                                    >

                                        Seguir comprando

                                    </button>

                                    <button

                                        onClick={() => navigate("/cart")}

                                        className="
                                            px-6
                                            py-3
                                            bg-[#3b2a24]
                                            text-white
                                            rounded-full
                                            hover:bg-[#56413a]
                                            transition
                                        "

                                    >

                                        Ir al carrito

                                    </button>

                                </div>

                            </div>

                        )

                    }

                </div>

            </div>

        </section>

    )

}

export default ItemDetail