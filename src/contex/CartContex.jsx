import { createContext, useState, useEffect } from "react"

export const CartContex = createContext()

export const CartProvider = ({ children }) => {

    // Cargar carrito desde localStorage
    const [cart, setCart] = useState(() => {

        const savedCart = localStorage.getItem("cart")

        return savedCart ? JSON.parse(savedCart) : []

    })

    // Guardar carrito cada vez que cambie
    useEffect(() => {

        localStorage.setItem("cart", JSON.stringify(cart))

    }, [cart])

    // Determina si dos productos son la misma variante
    const isSameProduct = (item, product) => {

        return (
            item.id === product.id &&
            item.aroma === product.aroma &&
            item.color?.name === product.color?.name
        )

    }

    // Agregar producto
    const addProduct = (product) => {

        const existingProduct = cart.find((item) =>
            isSameProduct(item, product)
        )

        if (existingProduct) {

            const updatedCart = cart.map((item) => {

                if (isSameProduct(item, product)) {

                    return {
                        ...item,
                        quantity: item.quantity + product.quantity
                    }

                }

                return item

            })

            setCart(updatedCart)
            return

        }

        setCart([...cart, product])

    }

    // Eliminar producto
    const removeProduct = (product) => {

        const updatedCart = cart.filter((item) =>
            !isSameProduct(item, product)
        )

        setCart(updatedCart)

    }

    // Vaciar carrito
    const clearCart = () => {

        setCart([])
        localStorage.removeItem("cart")

    }

    // Cantidad total
    const totalQuantity = cart.reduce((acc, product) => {

        return acc + product.quantity

    }, 0)

    // Precio total
    const totalPrice = cart.reduce((acc, product) => {

        return acc + (product.price * product.quantity)

    }, 0)

    return (

        <CartContex.Provider
            value={{
                cart,
                addProduct,
                removeProduct,
                clearCart,
                totalQuantity,
                totalPrice
            }}
        >

            {children}

        </CartContex.Provider>

    )

}