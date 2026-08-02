import React from 'react'


const CategoryPreview = ({ categories }) => {


  return (
    <section className="py-16">

      <div className="text-center mb-10">

        <span className="
          text-[#7d8b72]
          text-xs
          tracking-[0.25em]
          uppercase
        ">
          Explora
        </span>


        <h2 className="
          text-3xl
          font-serif
          text-[#3b2a24]
          mt-2
        ">
          Nuestras categorías
        </h2>

      </div>


      <div className="
        grid
        grid-cols-4
        gap-5
      ">


        {
          categories.map((category)=>(
            
              <article
                key={category.id}
                className="
                  group
                  bg-white
                  rounded-2xl
                  overflow-hidden
                  border
                  border-[#ece5dc]
                  shadow-sm
                  hover:shadow-xl
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >

              <div
              className="
                w-full
                h-60
                object-cover
                transition-transform
                duration-500
                group-hover:scale-110
              "
              >

                <img
                  src={category.image}
                  alt={category.name}
                  className="
                    w-full
                    h-full
                    object-cover
                    transition
                    duration-300
                    group-hover:scale-105
                  "
                />

              </div>
              <div className="p-6">

                <h3
                  className="
                    font-serif
                    text-xl
                    text-[#3b2a24]
                  "
                >
                  {category.name}
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                  "
                >
                  {category.description}
                </p>

              </div>
             


            </article>

          ))
        }


      </div>


    </section>
  )
}


export default CategoryPreview