import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './Checkout.css'
import { SubTotal } from './SubTotal';
import { removeFromcart } from './cartAction';

export const Checkout = () => {

    const cartState = useSelector(state => state.cart);
    const dispatch = useDispatch();


  return (
    <div className='checkout'>
        <div className="checkout_item">
            {cartState.cart.map(item => {
                return(
                    <div className='checkout_product'>
                        <img src={item.image} />
                        <div className='product_info'>
                            <h4>{item.title}</h4>
                            <p>{item.rating}</p>
                            <p>${item.price}</p>
                            <button onClick={() =>dispatch(removeFromcart(item.id))}>
                                Remove from Cart
                            </button>
                        </div>
                    </div>
                )
            })}
        </div>
        <div className='subtotal'>
            <SubTotal />
        </div>
    </div>
  )
}
