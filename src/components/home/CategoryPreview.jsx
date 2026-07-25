import React, { useEffect, useState } from 'react'
import { getCategories } from '../../services/categories'


const CategoryPreview = () => {

  const [categories, setCategories] = useState([])


  useEffect(() => {

    getCategories()
      .then((data) => setCategories(data))

  }, [])


  return (
    <section className="py-12">

      <div className="grid grid-cols-4 gap-4">

        {
          categories.map((category) => (

            <div 
              key={category.id}
              className="
                border-t-2
                border-[#b86b52]
                p-5
                min-h-[140px]
                bg-[#f7f1e8]
              "
            >

              <h3 className="font-serif text-xl text-[#3b2a24]">
                {category.name}
              </h3>

              <p className="mt-3 text-sm text-gray-700">
                {category.description}
              </p>

            </div>

          ))
        }

      </div>

    </section>
  )
}

export default CategoryPreview