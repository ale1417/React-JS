import React from 'react'
import { CartWidget } from './CartWidget.jsx'
import logoUrl from '/foodgo.svg'

export const NavBar = () => {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">
          <img src={logoUrl} alt="Food Go logo" />
          <span>Food Go</span>
        </div>

        <div className="links">
          <a href="#">Inicio</a>
          <a href="#">Productos</a>
          <a href="#">Ofertas</a>
          <a href="#">Contacto</a>
          <CartWidget count={2} />
        </div>
      </div>
    </nav>
  )
}
