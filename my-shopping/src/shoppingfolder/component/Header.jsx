
import React from 'react'

const Header = () => {
  return (
   <div className='Headersection'>
    <div className="left">
      <div className="title">
        <h2>Shopping Mall</h2>
      </div>
    </div>
    <div className="center">
      <ul>
        <li>Women</li>
        <li>Men</li>
        <li>Children</li>
        <li>Beauty</li>
      </ul>

    </div>
    <div className="search">
      <input type="text" placeholder='search' />
    </div>

    <div className="right">
      <div className="singin">
        Signin / Signup  
      </div>
      <img src="assets/cart.png" alt="cart"  className='cart' />
    </div>
   </div>
    
  );
}

export default Header