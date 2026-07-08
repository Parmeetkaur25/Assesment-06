import React, { useState, useCallback, Suspense, lazy } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import useProductFilters from './hooks/useProductFilters'
import ProductCard from './components/ProductCard'

const CheckoutModal = lazy(() => import('./components/CheckoutModal'))

async function fetchProducts() {
	const res = await fetch('https://dummyjson.com/products')
	if (!res.ok) throw new Error('Failed to fetch')
	const data = await res.json()
	return data.products
}

export default function App() {
	const { data: products, isLoading, error } = useQuery({
		queryKey: ['products'],
		queryFn: fetchProducts,
	})

	const { search, sort, handlers, filtered } = useProductFilters(products || [])

	const [cartCount, setCartCount] = useState(0)
	const [showCheckout, setShowCheckout] = useState(false)

	const addToCartMutation = useMutation({
		mutationFn: async (product) => {
			// Optimistic demo: try to POST to dummyjson (may or may not persist)
			const res = await fetch('https://dummyjson.com/carts/add', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ products: [{ id: product.id, quantity: 1 }] }),
			})
			if (!res.ok) throw new Error('Add to cart failed')
			return res.json()
		},
		onMutate: async (product) => {
			// optimistic update: increment cart count immediately
			setCartCount((c) => c + 1)
			return { previousCount: cartCount }
		},
		onError: (err, product, context) => {
			// rollback
			setCartCount(context?.previousCount ?? 0)
			console.error('Add to cart failed, rolled back', err)
		},
		onSettled: () => {
			// In a real app we might refetch cart data
		},
	})

	const handleAddToCart = useCallback((product) => {
		addToCartMutation.mutate(product)
	}, [addToCartMutation])

	if (isLoading) {
		return <div className="screen-message">Loading products...</div>
	}
	if (error) {
		return <div className="screen-message">Error loading products</div>
	}

	return (
		<div className="app-shell">
			<header className="app-header">
				<div>
					<h1>Product Dashboard</h1>
					<p className="app-subtitle">Search, sort, and add products to your cart with optimistic updates.</p>
				</div>
				<div className="top-bar">
					<span className="cart-count">Cart: {cartCount}</span>
					<button onClick={() => setShowCheckout(true)}>Proceed to Checkout</button>
				</div>
			</header>

			<section className="controls">
				<input
					placeholder="Search products..."
					value={search}
					onChange={(e) => handlers.setSearch(e.target.value)}
					className="control-input"
				/>

				<select className="control-input" value={sort} onChange={(e) => handlers.setSort(e.target.value)}>
					<option value="none">Sort</option>
					<option value="low">Price: Low to High</option>
					<option value="high">Price: High to Low</option>
				</select>
			</section>

			<main className="product-grid">
				{filtered.map((p) => (
					<ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
				))}
			</main>

			{showCheckout && (
				<Suspense fallback={<div className="screen-message">Loading checkout...</div>}>
					<CheckoutModal onClose={() => setShowCheckout(false)} cartCount={cartCount} />
				</Suspense>
			)}
		</div>
	)
}

