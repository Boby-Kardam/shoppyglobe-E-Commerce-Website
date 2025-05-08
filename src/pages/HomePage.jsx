import { useState } from 'react'
import ProductList from '../components/Product/ProductList'
import './HomePage.css'

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="home-page">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <ProductList searchTerm={searchTerm} />
    </div>
  )
}

export default HomePage