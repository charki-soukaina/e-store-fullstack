import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import './CartItem.css';

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item__img">
        {item.productImageUrl
          ? <img src={item.productImageUrl} alt={item.productName} />
          : <div className="cart-item__img-placeholder">✦</div>
        }
      </div>

      <div className="cart-item__info">
        <p className="cart-item__category">✦ Produit</p>
        <p className="cart-item__name">{item.productName}</p>
        <p className="cart-item__unit">{formatPrice(item.productPrice)} / unité</p>
      </div>

      <div className="cart-item__qty">
        <button onClick={() =>
          item.quantity > 1
            ? updateQuantity(item.itemId, item.quantity - 1)
            : removeItem(item.itemId)
        }>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.itemId, item.quantity + 1)}>+</button>
      </div>

      <div className="cart-item__subtotal">{formatPrice(item.subtotal)}</div>

      <button className="cart-item__remove" onClick={() => removeItem(item.itemId)}>
        ✕
      </button>
    </div>
  );
}