import React from 'react'

export default function CheckoutModal({ onClose, cartCount }) {
  return (
    <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{background:'#fff', padding:20, borderRadius:8, width:400}}>
        <h2>Checkout</h2>
        <p>Items in cart: {cartCount}</p>
        <button onClick={onClose} style={{marginTop:12}}>Close</button>
      </div>
    </div>
  )
}
