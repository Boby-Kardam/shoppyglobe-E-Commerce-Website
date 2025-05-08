import { useState, useEffect } from 'react'
import ProductItem from './ProductItem'
import useProducts from '../../hooks/useProducts'
import './ProductList.css'

function ProductList({ searchTerm }) {
  const { products, loading, error } = useProducts()
  const [filteredProducts, setFilteredProducts] = useState([])

  useEffect(() => {
    if (products) {
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredProducts(filtered)
    }
  }, [products, searchTerm])

  if (loading) return <div>Loading products...</div>
  if (error) return <div>Error loading products: {error}</div>

  return (
    <div className="product-list">
      {filteredProducts.length > 0 ? (
        filteredProducts.map(product => (
          <ProductItem key={product.id} product={product} />
        ))
      ) : (
        <div>No products found matching your search.</div>
      )}
    </div>
  )
}

export default ProductList