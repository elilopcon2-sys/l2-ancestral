import React from "react"
import CartItem from "./CartItem"

const CartList = ({ cart }) => {

    return (

        <div>

            {cart.map((product) => (

                <CartItem
                    key={`${product.id}-${product.aroma ?? ""}-${product.color?.name ?? ""}`}
                    product={product}
                />

            ))}

        </div>

    )

}

export default CartList