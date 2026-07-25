import React from 'react'
import CartWidget from './CartWidget'
import { NavLink } from "react-router-dom"
import Logo from "../../assets/images/l2-ancestral-icono.svg"


const navLinkClass = ({ isActive }) =>
  isActive
    ? "bg-[#3b2a24] text-white px-5 py-2 rounded-full hover:text-[#8b5e3c] transition"
    : "hover:text-[#8b5e3c] transition"


const NavBar = () => {
  return (
    <header className="bg-[#f7f1e9]">

      <nav className="max-w-7xl mx-auto flex items-center justify-between px-10 py-5 border-b border-[#e5d8cc]">

        <div className="flex items-center gap-1">
         <img 
            src={Logo}
            alt="L2 Ancestral"
            className="w-15"
          />
         <h1 className="text-lg tracking-[0.25em] uppercase font-serif text-[#3b2a23]">
           L2 Ancestral
         </h1>
        </div>


        {/* Menú */}
        <ul className="flex gap-6 items-center text-[#3b2a23] font-serif text-sm">

          <li>
            <NavLink 
              to="/" 
              end
              className={navLinkClass}
            >
              Inicio
            </NavLink>
          </li>


          <li>
            <NavLink 
              to="/category/velas"
              className={navLinkClass}
            >
              Velas
            </NavLink>
          </li>


          <li>
            <NavLink 
              to="/category/difusores"
              className={navLinkClass}
            >
              Difusores
            </NavLink>
          </li>


          <li>
            <NavLink 
              to="/category/mochilas"
              className={navLinkClass}
            >
              Mochilas
            </NavLink>
          </li>


          <li>
            <NavLink 
              to="/category/kits"
              className={navLinkClass}
            >
              Kits
            </NavLink>
          </li>

        </ul>


        {/* Carrito */}
        <CartWidget />


      </nav>

    </header>
  )
}

export default NavBar