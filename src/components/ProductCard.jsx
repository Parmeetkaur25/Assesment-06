import React from 'react'

function ProductCard({ product, onAddToCart }) {
  console.log('Render ProductCard', product.id)
  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} className="product-image" />
      <div className="product-details">
        <h3>{product.title}</h3>
        <p>${product.price}</p>
        <button onClick={() => onAddToCart(product)}>Add to Cart</button>
      </div>
    </article>
  )
}

export default React.memo(ProductCard)
