import { useState, useMemo } from 'react'

export default function useProductFilters(products = [], initialSearch = '', initialSort = 'none') {
  const [search, setSearch] = useState(initialSearch)
  const [sort, setSort] = useState(initialSort)

  const handlers = {
    setSearch,
    setSort,
  }

  const filtered = useMemo(() => {
    if (!products) return []
    const q = search.trim().toLowerCase()
    let list = products.slice()
    if (q) {
      list = list.filter((p) => p.title.toLowerCase().includes(q))
    }
    if (sort === 'low') {
      list.sort((a, b) => a.price - b.price)
    } else if (sort === 'high') {
      list.sort((a, b) => b.price - a.price)
    }
    return list
  }, [products, search, sort])

  return { search, sort, handlers, filtered }
}
