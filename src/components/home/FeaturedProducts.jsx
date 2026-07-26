import React from 'react'
import ItemListContainer from '../../containers/ItemListContainer'


const FeaturedProducts = () => {


return (

<section className="py-16">

  <div className="text-center mb-10">

    <span className="
      text-[#7d8b72]
      text-xs
      tracking-[0.25em]
      uppercase
    ">
      Selección de la semana
    </span>


    <h2 className="
      text-3xl
      font-serif
      text-[#3b2a24]
      mt-2
    ">
      Productos destacados
    </h2>

  </div>


  <ItemListContainer />


</section>

)

}

export default FeaturedProducts