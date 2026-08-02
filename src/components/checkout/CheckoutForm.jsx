import { useState } from "react"

const CheckoutForm = () => {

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

    const handleSubmit = (event) => {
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

        console.log(formData)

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