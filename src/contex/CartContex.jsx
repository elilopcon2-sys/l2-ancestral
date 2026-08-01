import { createContext, useState} from "react"

export const CartContext = createContext()

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([])
    console.log(cart)
    
    const addProduct = (product) => {

     const existingProduct = cart.find((item) =>
        item.id === product.id &&
        item.aroma === product.aroma &&
         item.color.name === product.color.name
     )

     if (existingProduct) {    

        const updatedCart = cart.map((item) => {

            if (
            item.id === product.id &&
            item.aroma === product.aroma &&
            item.color.name === product.color.name
            ) {

            return {
            ...item,
            quantity: item.quantity + product.quantity
            }

        }

        return item

        })

        setCart(updatedCart)

        }
        else {
        setCart([...cart, product])
        }     

    }

    const totalQuantity = cart.reduce((total, item) => {

     return total + item.quantity

     }, 0)


 return (

        <CartContext.Provider value={{cart, addProduct, totalQuantity}}>

            {children}

        </CartContext.Provider>

    )

}