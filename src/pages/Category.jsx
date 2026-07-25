import React from 'react'
import { useParams } from "react-router-dom"



const Category = () => {
 const { categoryName } = useParams()
  return (
 
    <h2> Categoria:{categoryName} </h2>
  )
}

export default Category