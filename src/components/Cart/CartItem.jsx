import { useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity } from '../../store/cartSlice'
import './CartItem.css'

function CartItem({ item }) {
  const dispatch = useDispatch()

  const handleRemove = () => {
    dispatch(removeFromCart(item.id))
  }

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value)
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
    }
  }

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div className="item-details">
        <h3>{item.title}</h3>
        <p>${item.price}</p>
      </div>
      <div className="item-quantity">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={handleQuantityChange}
        />
      </div>
      <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>
      <button onClick={handleRemove} className="remove-btn">
        Remove
      </button>
    </div>
  )
}

export default CartItem