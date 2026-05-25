import React from 'react'
import { Product } from './Product'
import './Home.css'

export const Home = () => {
  return (
    <div className='home'>
        <div>
            <Product 
                id="1"
                title="Wireless Noise-Cancelling Headphones"
                price="129.99"
                rating ="⭐⭐⭐"
                image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
            />
            <Product 
                id="2"
                title="Smart Fitness Watch"
                price="89.99"
                rating ="⭐⭐⭐⭐"
                image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
            />
        </div>
        <div>
             <Product 
                id="2"
                title="Running Sport Sneakers"
                price="77.99"
                rating ="⭐⭐⭐"
                image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
            />
        </div>
    </div>
  )
}
