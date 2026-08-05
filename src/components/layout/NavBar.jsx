import React, { useState } from "react"
import { NavLink } from "react-router-dom"
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"
import CartWidget from "./CartWidget"
import Logo from "../../assets/images/l2-ancestral-icono.svg"

const navLinkClass = ({ isActive }) =>
  isActive
    ? "bg-[#3b2a24] text-white px-5 py-2 rounded-full hover:text-[#8b5e3c] transition"
    : "hover:text-[#8b5e3c] transition"

const NavBar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (

    <header className="bg-[#f7f1e9] sticky top-0 z-50">

      <nav
        className="
          max-w-7xl
          mx-auto
          flex
          items-center
          justify-between
          px-6
          lg:px-10
          py-5
          border-b
          border-[#e5d8cc]
        "
      >

        {/* Menú hamburguesa */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            lg:hidden
            w-10
            flex
            justify-start
            text-3xl
            text-[#3b2a23]
          "
        >
          {
            menuOpen
              ? <HiOutlineX />
              : <HiOutlineMenu />
          }
        </button>


        {/* Logo */}

        <div className="flex items-center gap-2">

          <img
            src={Logo}
            alt="L2 Ancestral"
            className="w-14"
          />

          <h1
            className="
              hidden
              md:block
              text-lg
              tracking-[0.25em]
              uppercase
              font-serif
              text-[#3b2a23]
            "
          >
            L2 Ancestral
          </h1>

        </div>


        {/* Menú escritorio */}

        <ul
          className="
            hidden
            lg:flex
            gap-6
            items-center
            text-[#3b2a23]
            font-serif
            text-sm
          "
        >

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

        <div
          className="
            w-10
            flex
            justify-end
          "
        >
          <CartWidget />
        </div>

      </nav>


      {/* Menú móvil */}

      {
        menuOpen && (

          <div
            className="
              lg:hidden
              bg-[#f7f1e9]
              border-b
              border-[#e5d8cc]
            "
          >

            <ul
              className="
                flex
                flex-col
                items-center
                gap-6
                py-6
                font-serif
                text-[#3b2a23]
              "
            >

              <li>
                <NavLink
                  to="/"
                  end
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Inicio
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/category/velas"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Velas
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/category/difusores"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Difusores
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/category/mochilas"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Mochilas
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/category/kits"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Kits
                </NavLink>
              </li>

            </ul>

          </div>

        )
      }

    </header>

  )

}

export default NavBar