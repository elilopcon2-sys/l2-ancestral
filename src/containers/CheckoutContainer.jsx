import CheckoutForm from "../components/checkout/CheckoutForm"

const CheckoutContainer = () => {

    return (

        <div className="max-w-4xl mx-auto py-10">

            <h1 className="text-3xl font-serif mb-8">
                Finalizar compra
            </h1>

            <CheckoutForm />

        </div>

    )

}

export default CheckoutContainer