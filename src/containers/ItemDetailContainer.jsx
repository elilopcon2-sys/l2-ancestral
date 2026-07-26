import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../services/products'
import ItemDetail from '../components/products/ItemDetail'


const ItemDetailContainer = () => {

  const { id } = useParams()

  const [product, setProduct] = useState(null)


  useEffect(() => {

    getProductById(id)
      .then((data) => {
        console.log("Producto:", data)
        setProduct(data)
      })

  }, [id])


  if (!product) {
    return <p>Cargando...</p>
  }


  return (
    <ItemDetail product={product}/>
  )
}


export default ItemDetailContainer