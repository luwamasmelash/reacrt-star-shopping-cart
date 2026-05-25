import React from 'react'
import './SubTotal.css'
import { useSelector } from 'react-redux'
import { getTotal } from './cartReducer';

export const SubTotal = () => {

    const cartState = useSelector(state => state.cart);

  return (
    <div className='subtotal'>
        <div className='subtotal_area'>
            <p>Subtotal ({cartState.cart.length} items): ${getTotal(cartState.cart)}</p>
            <button>Proceed to Checkout</button>
        </div>
    </div>
  )
}
