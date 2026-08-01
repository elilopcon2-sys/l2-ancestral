import { useContext } from "react"
import { CartContext } from "../contex/CartContex"

const CartContainer = () => {

    const { cart } = useContext(CartContext)

    console.log(cart)

    return (

        <h1>Carrito</h1>

    )

}

export default CartContainer