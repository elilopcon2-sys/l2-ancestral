import { useState, useContext } from "react"
import { db } from "../../firebase/config"
import { collection, addDoc } from "firebase/firestore"
import { CartContex } from "../../contex/CartContex"
import { useNavigate } from "react-router-dom"



const CheckoutForm = () => {
 const { cart, totalPrice, clearCart } = useContext(CartContex)
 const [orderId, setOrderId] = useState("")
 const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    })

    const handleChange = (event) => {

     const { name, value } = event.target

   
     if (name === "name") {

        const regexName = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/

        if (!regexName.test(value)) {
            return
        }

     }

   
     if (name === "phone") {

            const regexPhone = /^[0-9]*$/

            if (!regexPhone.test(value)) {
                return
            }

     }

        setFormData({
            ...formData,
            [name]: value
        })

    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        const regexName = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/

          if (!regexName.test(formData.name)) {
          alert("El nombre solo puede contener letras.")

        return
        }

        const regexPhone = /^[0-9]{10}$/

            if (!regexPhone.test(formData.phone)) {
            alert("El teléfono debe tener exactamente 10 números.")

            return

        }

        const order = {
            buyer: formData,
            items: cart,
            total: totalPrice,
            date: new Date()
        }
        const ordersRef = collection(db, "orders")

        try {

            const docRef = await addDoc(ordersRef, order)

            setOrderId(docRef.id)

            clearCart()

        } catch (error) {

            console.error(error)

        }

        console.log(formData)

    }

    if (orderId) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-serif text-[#3b2a24]">
                    ¡Gracias por tu compra!
                </h1>

                <p className="mt-6">
                    Tu pedido fue registrado correctamente.
                </p>

                <p className="mt-2">
                    Número de orden:
                </p>

                <h2 className="text-2xl font-bold text-[#7d8b72] mt-3">
                    {orderId}
                </h2>
                
                <button
                    onClick={() => navigate("/")}
                    className="
                        mt-8
                        px-6
                        py-3
                        bg-[#7d8b72]
                        text-white
                        rounded
                        hover:bg-[#6b7862]
                        transition
                    "
                >
                    Volver al inicio
                </button>


            </div>

        )

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
        >

            <input
                type="text"
                name="name"
                required
                minLength={3}
                maxLength={50}
                placeholder="Nombre completo"
                value={formData.name}
                onChange={handleChange}
                className="border p-3"
            />

            <input
                type="email"
                name="email"
                required
                placeholder="Correo electrónico"
                value={formData.email}
                onChange={handleChange}
                className="border p-3"
            />

            <input
                type="tel"
                name="phone"
                required                
                minLength={10}
                maxLength={10}   
                placeholder="Teléfono"
                value={formData.phone}
                onChange={handleChange}
                className="border p-3"
            />
             <input
                type="text"
                name="address"
                required
                placeholder="Dirección"
                value={formData.address}
                onChange={handleChange}
                className="border p-3"
            />

            <button
                type="submit"
                className="bg-[#7d8b72] text-white py-3"
            >
                Confirmar compra
            </button>

        </form>

    )

}

export default CheckoutForm