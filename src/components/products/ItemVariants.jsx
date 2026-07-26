import React from 'react'


const ItemVariants = ({
  variants,
  selectedAroma,
  setSelectedAroma,
  selectedColor,
  setSelectedColor
}) => {


  return (
    <div className="mt-8">


      {/* AROMAS */}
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
                    onClick={() => setSelectedAroma(aroma)}
                    className={`
                      border
                      px-4
                      py-2
                      text-sm
                      transition
                      ${
                        selectedAroma === aroma
                        ? "bg-[#3b2a24] text-white border-[#3b2a24]"
                        : "border-[#d9c8b3] text-[#3b2a24]"
                      }
                    `}
                  >
                    {aroma}
                  </button>

                ))
              }

            </div>

          </div>

        )
      }



      {/* COLORES */}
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
                    onClick={() => setSelectedColor(color)}
                    className={`
                      flex
                      items-center
                      gap-2
                      border
                      px-4
                      py-2
                      text-sm
                      transition
                      ${
                        selectedColor?.name === color.name
                        ? "bg-[#3b2a24] text-white border-[#3b2a24]"
                        : "border-[#d9c8b3] text-[#3b2a24]"
                      }
                    `}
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