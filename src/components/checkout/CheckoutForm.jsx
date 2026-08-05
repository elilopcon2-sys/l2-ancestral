import { useState, useContext } from "react"
import { db } from "../../firebase/config"
import { collection, addDoc } from "firebase/firestore"
import { CartContex } from "../../contex/CartContex"
import { useNavigate } from "react-router-dom"

const CheckoutForm = () => {

    const { cart, totalPrice, clearCart } = useContext(CartContex)

    const [orderId, setOrderId] = useState("")
    const [loading, setLoading] = useState(false)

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

            if (!regexName.test(value)) return

        }

        if (name === "phone") {

            const regexPhone = /^[0-9]*$/

            if (!regexPhone.test(value)) return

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

        setLoading(true)

        const order = {

            buyer: formData,
            items: cart,
            total: totalPrice,
            date: new Date()

        }

        try {

            const ordersRef = collection(db, "orders")
            const docRef = await addDoc(ordersRef, order)

            setOrderId(docRef.id)

            clearCart()

        } catch (error) {

            console.error(error)
            alert("Ocurrió un error al registrar tu pedido.")

        } finally {

            setLoading(false)

        }

    }

    if (orderId) {

        return (

            <section
                className="
                    max-w-2xl
                    mx-auto
                    py-20
                    px-6
                    text-center
                "
            >

                <div
                    className="
                        bg-[#f7f1e8]
                        border
                        border-[#e5d8cc]
                        rounded-3xl
                        shadow-sm
                        p-10
                    "
                >

                    <div className="text-6xl mb-6">
                        🌿
                    </div>

                    <h1
                        className="
                            text-4xl
                            font-serif
                            text-[#3b2a24]
                        "
                    >
                        ¡Gracias por tu compra!
                    </h1>

                    <p
                        className="
                            mt-5
                            text-gray-700
                        "
                    >
                        Hemos recibido tu pedido correctamente.
                    </p>

                    <p
                        className="
                            mt-2
                            text-gray-700
                        "
                    >
                        Muy pronto prepararemos tus productos artesanales con mucho cariño.
                    </p>

                    <div
                        className="
                            mt-8
                            bg-white
                            border
                            border-[#d9c8b3]
                            rounded-xl
                            p-5
                        "
                    >

                        <p
                            className="
                                text-sm
                                uppercase
                                tracking-widest
                                text-gray-500
                            "
                        >
                            Número de orden
                        </p>

                        <h2
                            className="
                                mt-2
                                text-2xl
                                font-bold
                                text-[#7d8b72]
                                break-all
                            "
                        >
                            {orderId}
                        </h2>

                    </div>

                    <button
                        onClick={() => navigate("/")}
                        className="
                            mt-8
                            bg-[#3b2a24]
                            text-white
                            px-8
                            py-3
                            rounded-full
                            hover:bg-[#56413a]
                            transition
                        "
                    >
                        Volver al inicio
                    </button>

                </div>

            </section>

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
                disabled={loading}
                className="
                    bg-[#7d8b72]
                    text-white
                    py-3
                    rounded
                    transition
                    hover:bg-[#6b7862]
                    disabled:bg-gray-400
                    disabled:cursor-not-allowed
                "
            >
                {
                    loading
                        ? "Procesando pedido..."
                        : "Confirmar compra"
                }
            </button>

        </form>

    )

}

export default CheckoutForm