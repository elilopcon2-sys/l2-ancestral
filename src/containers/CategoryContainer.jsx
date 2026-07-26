import React, { useEffect, useState } from 'react'
import { getCategories } from '../services/categories'
import CategoryPreview from '../components/home/CategoryPreview'


const CategoryContainer = () => {

  const [categories, setCategories] = useState([])


  useEffect(() => {

    getCategories()
      .then((data) => setCategories(data))

  }, [])


  return (
    <CategoryPreview categories={categories}/>
  )
}


export default CategoryContainer