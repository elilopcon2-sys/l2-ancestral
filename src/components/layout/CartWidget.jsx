import { FaShoppingBag } from "react-icons/fa"
import { useContext } from "react"
import { CartContext } from "../../contex/CartContex"
import { useNavigate } from "react-router-dom"

const CartWidget = () => {

    const { totalQuantity } = useContext(CartContext)
    const navigate = useNavigate()

    return (

        <div  onClick={() => navigate("/cart")}
             className="relative cursor-pointer">

            <FaShoppingBag />

            {
                totalQuantity > 0 && (

                    <span
                        className="
                            absolute
                            -top-2
                            -right-2
                            w-5
                            h-5
                            rounded-full
                            bg-[#7d8b72]
                            text-white
                            text-xs
                            flex
                            items-center
                            justify-center
                        "
                    >
                        {totalQuantity}
                    </span>

                )
            }

        </div>

    )

}

export default CartWidget