import React from 'react'


const ItemVariants = ({ variants }) => {


  return (
    <div className="mt-8">
      
      {
        variants?.aromas && (

          <div className="mb-8">

            <h3
              className="
                font-serif
                text-lg
                text-[#3b2a24]
                mb-4
              "
            >
              Aroma
            </h3>


            <div className="flex gap-3 flex-wrap">

              {
                variants.aromas.map((aroma) => (

                  <button
                    key={aroma}
                    className="
                      border
                      border-[#d9c8b3]
                      px-4
                      py-2
                      text-sm
                      text-[#3b2a24]
                      hover:bg-[#f7f1e8]
                      transition
                    "
                  >
                    {aroma}
                  </button>

                ))
              }

            </div>

          </div>

        )
      }

      {
        variants?.colors && (

          <div>

            <h3
              className="
                font-serif
                text-lg
                text-[#3b2a24]
                mb-4
              "
            >
              Color
            </h3>


            <div className="flex gap-4 flex-wrap">

              {
                variants.colors.map((color) => (

                  <button
                    key={color.name}
                    className="
                      flex
                      items-center
                      gap-2
                      border
                      border-[#d9c8b3]
                      px-4
                      py-2
                      text-sm
                      text-[#3b2a24]
                      hover:bg-[#f7f1e8]
                      transition
                    "
                  >

                    <span
                      className="
                        w-5
                        h-5
                        rounded-full
                        border
                        border-gray-300
                      "
                      style={{
                        backgroundColor: color.hex
                      }}
                    />

                    {color.name}

                  </button>

                ))
              }

            </div>


          </div>

        )
      }


    </div>
  )
}


export default ItemVariants