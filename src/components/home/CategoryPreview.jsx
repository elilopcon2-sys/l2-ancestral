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
                bg-[#f7f1e8]
                p-6
              "
            >

              <div className="
                h-24
                bg-[#d9c8b3]
                flex
                items-center
                justify-center
              ">

                <span className="
                  text-[#3b2a24]
                  font-serif
                  text-2xl
                ">
                  {category.name.charAt(0)}
                </span>

              </div>


              <h3 className="
                mt-4
                font-serif
                text-xl
                text-[#3b2a24]
              ">
                {category.name}
              </h3>


              <p className="
                mt-2
                text-sm
              ">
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