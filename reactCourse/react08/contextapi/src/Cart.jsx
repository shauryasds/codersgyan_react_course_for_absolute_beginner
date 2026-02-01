import React from 'react'
import Orders from './Orders'
import Products from './Products'

function Cart() {
  console.log("rerenderd cart")
  return (
    <div>Cart

<Orders  ></Orders>
   <Products  ></Products>
    </div>
  )
}

export default Cart