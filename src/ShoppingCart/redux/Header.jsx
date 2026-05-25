import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export const Header = () => {
  const cartState = useSelector(state => state.cart)
  return (
   
    <div className='header'>
        <div className="header_end">
          <Link to='/checkout' style={{textDecoration: "none", color: 'white'}}>
            <span>Cart<strong>{cartState.cart.length}</strong></span>
          </Link>
        </div>
    </div>
  )
}
