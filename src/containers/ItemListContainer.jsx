import React, { useEffect, useState } from "react"
import { getFeaturedProducts } from "../services/products"
import ItemList from "../components/products/ItemList"


const ItemListContainer = () => {

  const [products, setProducts] = useState([])


  useEffect(() => {

    getFeaturedProducts()
      .then((data) => setProducts(data))

  }, [])


  return (
    <ItemList products={products}/>
  )
}


export default ItemListContainer