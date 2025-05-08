import { useSelector } from 'react-redux'
import CartItem from './CartItem'
import './Cart.css'

function Cart() {
  const cartItems = useSelector(state => state.cart.items)
  const total = useSelector(state => state.cart.total)

  return (
    <div className="cart">
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ${total.toFixed(2)}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart