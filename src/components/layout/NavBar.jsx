import React from 'react'
import CartWidget from './CartWidget'

const NavBar = () => {
  return (
    <header>
     <nav>
        <li> logo </li>
      <ul>
        <li>Inicio</li>
        <li>Velas</li>
        <li>Difusores</li>
        <li>Mochilas</li>
        <li>Kits</li>
        </ul>

        <CartWidget/>
     </nav>  
    </header>
  )
}

export default NavBar