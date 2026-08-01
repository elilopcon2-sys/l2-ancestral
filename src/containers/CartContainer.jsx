import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { CartContex } from "../contex/CartContex"
import CartList from "../components/cart/CartList"

const CartContainer = () => {

    const {
        cart,
        totalPrice,
        clearCart
    } = useContext(CartContex)

    const navigate = useNavigate()

    if (cart.length === 0) {

    return (

        <div className="text-center py-20">

            <h2 className="text-3xl font-serif">
                Explora nuestros productos y encuentra tu favorito.
            </h2>

            <button
                onClick={() => navigate("/")}
                className="mt-6 px-6 py-2 bg-[#7d8b72] text-white"
            >
                Ir a comprar
            </button>

        </div>

    )

    }

    return (

        <div className="max-w-5xl mx-auto py-10">

            <h1 className="text-3xl font-serif mb-8">
                Tu carrito
            </h1>

            <CartList cart={cart} />

            <div className="mt-8 border-t pt-6">

                <h2 className="text-2xl font-semibold">
                    Total: ${totalPrice.toLocaleString()}
                </h2>

                <div className="flex gap-4 mt-6">

                    <button
                        onClick={clearCart}
                        className="px-6 py-2 border"
                    >
                        Vaciar carrito
                    </button>

                    <button
                        onClick={() => navigate("/checkout")}
                        className="px-6 py-2 bg-[#7d8b72] text-white"
                    >
                        Finalizar compra
                    </button>

                </div>

            </div>

        </div>

    )

}

export default CartContainer