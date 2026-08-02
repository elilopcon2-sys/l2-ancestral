import React, { useEffect, useState } from "react"
import { getFeaturedProducts } from "../services/products"
import ItemList from "../components/products/ItemList"


const ItemListContainer = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {

    getFeaturedProducts()
     .then((data) => {
        setProducts(data)
        setLoading(false)
    })

  }, [])
  
   if (loading) {

    return (

        <div
            className="
                flex
                justify-center
                items-center
                py-24
            "
        >

            <div
                className="
                    w-14
                    h-14
                    border-4
                    border-[#d9c8b3]
                    border-t-[#7d8b72]
                    rounded-full
                    animate-spin
                "
            />

        </div>

     )

}

  return (
    <ItemList products={products}/>
  )
}


export default ItemListContainer