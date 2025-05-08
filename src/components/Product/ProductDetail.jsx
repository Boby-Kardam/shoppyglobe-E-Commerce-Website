import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`)
        if (!response.ok) throw new Error('Product not found')
        const data = await response.json()
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return <div>Loading product details...</div>
  if (error) return <div>Error: {error}</div>
  if (!product) return <div>Product not found</div>

  return (
    <div className="product-detail">
      <div className="product-images">
        <img src={product.thumbnail} alt={product.title} />
        <div className="gallery">
          {product.images.map((image, index) => (
            <img key={index} src={image} alt={`${product.title} ${index + 1}`} />
          ))}
        </div>
      </div>
      <div className="product-info">
        <h1>{product.title}</h1>
        <p className="brand">{product.brand}</p>
        <p className="price">${product.price}</p>
        <p className="discount">
          {product.discountPercentage}% off! (Save ${(product.price * product.discountPercentage / 100).toFixed(2)})
        </p>
        <p className="rating">Rating: {product.rating}/5</p>
        <p className="stock">In stock: {product.stock}</p>
        <p className="description">{product.description}</p>
      </div>
    </div>
  )
}

export default ProductDetail