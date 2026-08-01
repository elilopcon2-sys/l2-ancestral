import { useContext } from "react"
import { CartContex } from "../../contex/CartContex"

const CartItem = ({ product }) => {
    const { removeProduct } = useContext(CartContex)
    const subtotal = product.price * product.quantity

    return (

        <div
            className="
                flex
                items-center
                gap-6
                border-b
                py-6
            "
        >

            <img
                src={product.image}
                alt={product.name}
                className="
                    w-24
                    h-24
                    object-cover
                "
            />

            <div className="flex-1">

                <h3 className="font-serif text-xl">
                    {product.name}
                </h3>

                {
                    product.aroma &&
                    <p>Aroma: {product.aroma}</p>
                }

                {
                    product.color &&
                    <p>Color: {product.color.name}</p>
                }

                <p>Cantidad: {product.quantity}</p>

                <p>Precio: ${product.price}</p>

                <p className="font-semibold">
                    Subtotal: ${subtotal}
                </p>

                <button
                    onClick={() => removeProduct(product)}
                    className="
                        mt-4
                        text-red-600
                        hover:text-red-700
                        text-sm
                    "
                >
                   Eliminar
                </button>

            </div>

        </div>

    )

}

export default CartItem