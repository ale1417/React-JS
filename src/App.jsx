import React from 'react'
import { NavBar } from './components/NavBar.jsx'
import { ItemListContainer } from './components/ItemListContainer.jsx'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <ItemListContainer greeting="¡Bienvenido/a a Food Go! Tu tienda de comida y snacks." />
      </main>
    </>
  )
}
