import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './Pages.css';

const Cart = () => {
  const { cart, subtotal, tax, total, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <h1 className="page-title">Your Cart</h1>
        <p className="no-results">
          Your cart is empty.{' '}
          <Link to="/products" className="inline-link">
            Browse products
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="cart-header">
        <h1 className="page-title">Your Cart ({cart.length} items)</h1>
        <button className="clear-btn" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Estimated Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <hr />
          <div className="summary-row total-row">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;