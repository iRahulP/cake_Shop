import { useContext } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../ui/Modal';
import CartItem from './CartItem';
import CartContext from '../store/CartContext';
import { formatPrice } from '../../data/products';

const Cart = (props) => {
  const cartCtx = useContext(CartContext);

  const hasItems = cartCtx.items.length > 0;

  const cartItemRemoveHandler = (id) => {
    cartCtx.removeItem(id);
  };

  const cartItemAddHandler = (item) => {
    cartCtx.addItem(item);
  };

  return (
    <Modal onClose={props.onClose} labelledBy="cart-title">
      <div className="cart-panel">
        <div className="cart-panel__heading">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2 id="cart-title">Your bag</h2>
          </div>
          <button className="icon-button" type="button" onClick={props.onClose} aria-label="Close your bag">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {hasItems ? (
          <ul className="cart-items">
            {cartCtx.items.map((item) => (
              <CartItem
                key={item.id}
                name={item.name}
                amount={item.amount}
                price={item.price}
                onRemove={() => cartItemRemoveHandler(item.id)}
                onAdd={() => cartItemAddHandler(item)}
              />
            ))}
          </ul>
        ) : (
          <div className="cart-empty">
            <p>Your bag is waiting for something lovely.</p>
            <button className="text-link" type="button" onClick={props.onClose}>Keep browsing <span aria-hidden="true">→</span></button>
          </div>
        )}
        {hasItems && (
          <div className="cart-total">
            <span>Current estimate</span>
            <strong>{formatPrice(cartCtx.totalAmount)}</strong>
          </div>
        )}
        <div className="cart-actions">
          <button className="button button--outline" type="button" onClick={props.onClose}>
          Close
          </button>
          {hasItems && (
            <Link className="button button--primary" to="/order" onClick={props.onClose}>
              Request this order
            </Link>
          )}
        </div>
        {hasItems && <p className="cart-disclaimer">Your request is not confirmed until the bakery replies.</p>}
      </div>
    </Modal>
  );
};

export default Cart;
