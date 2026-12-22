import { useContext } from 'react';
import { Link } from 'react-router-dom';
import BakeItemForm from './BakeItemForm';
import CartContext from '../../store/CartContext';
import { formatPrice } from '../../../data/products';

const BakeItem = ({ product }) => {
  const cartCtx = useContext(CartContext);
  const addToCartHandler = (amount) => {
    cartCtx.addItem({
      id: product.id,
      name: product.name,
      amount,
      price: product.price,
    });
  };

  return (
    <article className="product-card">
      <Link className="product-card__image-link" to={`/cakes/${product.slug}`} aria-label={`View ${product.name}`}>
        <img
          className="product-card__image"
          src={product.image}
          alt={product.name}
          loading="lazy"
          width="640"
          height="480"
        />
      </Link>
      <div className="product-card__body">
        <div className="product-card__heading">
          <h3><Link to={`/cakes/${product.slug}`}>{product.name}</Link></h3>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-card__description">{product.description}</p>
        <BakeItemForm onAddToCart={addToCartHandler} />
      </div>
    </article>
  );
};

export default BakeItem;
