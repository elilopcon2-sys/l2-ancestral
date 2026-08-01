import { useContext } from "react"
import { CartContex } from "../contex/CartContex"
import CartList from "../components/cart/CartList"


const CartContainer = () => {

    const {
        cart,
        totalPrice,
        clearCart
    } = useContext(CartContex)

    return (
        <div>

            <CartList cart={cart} />

            <hr />

            <h2>
                Total: ${totalPrice.toLocaleString()}
            </h2>

            <button onClick={clearCart}>
                Vaciar carrito
            </button>

        </div>
    )

}

export default CartContainer