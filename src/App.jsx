import React from 'react'
import { Header } from './ShoppingCart/redux/Header'
import { Home } from './ShoppingCart/redux/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Checkout } from './ShoppingCart/redux/Checkout'

export const App = () => {
  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<><Header /> <Home /></>} />
      <Route path='/checkout' element={<><Header /><Checkout /></>} />
     </Routes>
    </BrowserRouter>
  )
}
