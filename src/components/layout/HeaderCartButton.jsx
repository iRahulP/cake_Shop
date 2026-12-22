import { useContext, useEffect, useState } from 'react';

import CartIcon from '../cart/CartIcon';
import CartContext from '../store/CartContext';

const HeaderCartButton = (props) => {
  const [btnIsHighlighted, setBtnIsHighlighted] = useState(false);
  const cartCtx = useContext(CartContext);

  const { items } = cartCtx;

  const numberOfCartItems = items.reduce((curNumber, item) => {
    return curNumber + item.amount;
  }, 0);

  const btnClasses = `cart-trigger ${btnIsHighlighted ? 'cart-trigger--bump' : ''}`;

  useEffect(() => {
    if (items.length === 0) {
      return;
    }
    setBtnIsHighlighted(true);

    const timer = setTimeout(() => {
      setBtnIsHighlighted(false);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [items]);

  return (
    <button
      className={btnClasses}
      onClick={props.onClick}
      aria-label={`Open your bag, ${numberOfCartItems} ${numberOfCartItems === 1 ? 'item' : 'items'}`}
    >
      <span className="cart-trigger__icon" aria-hidden="true">
        <CartIcon />
      </span>
      <span className="cart-trigger__label">Your bag</span>
      <span className="cart-trigger__count" aria-hidden="true">{numberOfCartItems}</span>
    </button>
  );
};

export default HeaderCartButton;
