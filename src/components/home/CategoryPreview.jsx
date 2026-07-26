import React, { useEffect, useState } from 'react'
import { getCategories } from '../../services/categories'


const CategoryPreview = () => {

  const [categories, setCategories] = useState([])


  useEffect(() => {

    getCategories()
      .then((data) => setCategories(data))

  }, [])


return (
    <section className="py-20">
     
      <div className="mb-12">

        <span className="
          text-[#7d8b72]
          text-xs
          tracking-[0.3em]
          uppercase
        ">
          Explora
        </span>


        <h2 className="
          text-4xl
          font-serif
          text-[#3b2a24]
          mt-3
        ">
          Nuestras creaciones
        </h2>

      </div>


      
      <div className="
        grid
        grid-cols-2
        gap-6
      ">


        {
          categories.map((category) => (

            <article
              key={category.id}
             className="
                 group
                 relative
                 bg-[#d9c8b3]/30
                 p-8
                 min-h-[220px]
                 flex
                 flex-col
                 justify-end
                 overflow-hidden
                 transition-all
                 duration-500
                 hover:bg-[#3b2a24]
                "
             >
              <div 
               className="
               absolute
               top-0
               left-0
               w-full
               h-1
               bg-[#b86b52]
               "
             />
              <h3
                className="
                  text-3xl
                  font-serif
                  text-[#3b2a24]
                  uppercase
                  tracking-wide
                  transition
                  duration-500
                  group-hover:text-[#f7f1e8]
                "
              >
                {category.name}
              </h3>


              <p
                className="
                  mt-3
                  max-w-sm
                  text-sm
                  text-gray-700
                  leading-relaxed
                  transition
                  duration-500
                  group-hover:text-[#f7f1e8]
                "
              >
                {category.description}
              </p>


            </article>

          ))
        }


      </div>


    </section>
  )
}

export default CategoryPreview