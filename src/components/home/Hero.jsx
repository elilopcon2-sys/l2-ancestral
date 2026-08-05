import React from 'react'
import logo from "../../assets/images/l2-ancestral-icono.svg"
import heroImage from "../../assets/images/hero-l2-ancestral.jpeg"

const Hero = () => {
  return (
        <section
          className="
            bg-[#f7f1e8]
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            items-center
            py-12
            px-6
            lg:px-16
          "
        >

        <div
          className="
            p-2
            lg:p-4
            text-center
            lg:text-left
          "
        >

        <span className="text-[#7d8b72] text-xs tracking-widest uppercase">
          Hecho a mano · Colombia
        </span>

        <h2 className="text-4xl md:text-5x1 font-serif text-[#3b2a24] leading-none mt-2">
          Objetos que
          <br />
          encienden historias.
        </h2>

        <p
          className="
            mt-5
            text-gray-700
            text-base
            md:text-lg
            max-w-lg
            mx-auto
            lg:mx-0
          "
        >
          Velas y tejidos artesanales para rituales cotidianos,
          regalos con intención y espacios que se sienten propios.
        </p>

        <button
          onClick={() =>
            document
              .getElementById("products")
              ?.scrollIntoView({
                behavior: "smooth"
              })
          }
          className="
            mt-6
            w-full
            sm: w-auto
            bg-[#3b2a24]
            text-[#f7f1e8]
            px-5
            py-3
            rounded-full
            hover:bg-[#56413a]
            transition          
            
          "
        >
          Explorar la colección
        </button>

       </div>


        <div
          className="
            h-[320px]
            md:h-[500px]
            lg:h-[600px]
            overflow-hidden
            rounded-3xl
          "
        >
        <img
        src={heroImage}
        alt="Productos artesanales L2 Ancestral"
        className="w-full h-full object-cover"
         />
       </div>

    </section>
  )
}

export default Hero