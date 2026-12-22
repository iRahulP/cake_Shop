import { formatPrice } from '../../data/products';

const CartItem = (props) => {
  return (
    <li className="cart-item">
      <div className="cart-item__detail">
        <h3>{props.name}</h3>
        <div className="cart-item__meta">
          <span>{formatPrice(props.price)} each</span>
          <span>Quantity {props.amount}</span>
        </div>
      </div>
      <div className="cart-item__actions" aria-label={`${props.name} quantity controls`}>
        <button type="button" onClick={props.onRemove} aria-label={`Remove one ${props.name}`}>−</button>
        <button type="button" onClick={props.onAdd} aria-label={`Add one ${props.name}`}>+</button>
      </div>
    </li>
  );
};

export default CartItem;
