import React from 'react'
import CartWidget from './CartWidget'
import { NavLink } from "react-router-dom"

const activeClass = ({ isActive }) => 
  isActive ? "text-[#5b3b2e]" : ""

const NavBar = () => {
  return (
    <header className="bg-[#f7f1e8]">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-6 border-b border-[#d8c7b8]">

        {/* Logo */}
        <div>
          <h1 className="text-2xl tracking-[0.25em] uppercase font-serif text-[#3b2a23]">
            L2 Ancestral
          </h1>
        </div>


        {/* Menú */}
        <ul className="flex gap-8 items-center text-[#3b2a23] font-serif text-sm">

          <li>
            <NavLink 
              to="/" 
              end 
              className={activeClass + " hover:text-[#8b5e3c] transition"}
            >
              Inicio
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/category/velas" 
              className={activeClass + " hover:text-[#8b5e3c] transition"}
            >
              Velas
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/category/difusores" 
              className={activeClass + " hover:text-[#8b5e3c] transition"}
            >
              Difusores
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/category/mochilas" 
              className={activeClass + " hover:text-[#8b5e3c] transition"}
            >
              Mochilas
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/category/kits" 
              className={activeClass + " hover:text-[#8b5e3c] transition"}
            >
              Kits
            </NavLink>
          </li>

        </ul>


        {/* Carrito */}
        <CartWidget/>

      </nav>
    </header>
  )
}

export default NavBar