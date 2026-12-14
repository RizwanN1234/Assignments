import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-item-img" />
      <div className="cart-item-info">
        <h4>{item.title}</h4>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
      </div>

      <div className="cart-item-controls">
        <button
          onClick={() => updateQuantity(item.id, -1)}
          className="qty-btn"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, 1)}
          className="qty-btn"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <p className="cart-item-subtotal">
        ${(item.price * item.quantity).toFixed(2)}
      </p>

      <button
        onClick={() => removeFromCart(item.id)}
        className="remove-btn"
        aria-label="Remove item"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;