import { useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CartContext from '../components/store/CartContext';
import BakeItemForm from '../components/core/cakeItems/BakeItemForm';
import { formatPrice, getProductBySlug } from '../data/products';
import NotFound from './NotFound';

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const cartCtx = useContext(CartContext);
  const product = getProductBySlug(slug);

  if (!product) {
    return <NotFound />;
  }

  const addToCart = (amount) => {
    cartCtx.addItem({
      id: product.id,
      name: product.name,
      amount,
      price: product.price,
    });
  };

  return (
    <main className="page-main product-detail">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Our cakes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <div className="product-detail__layout">
        <div className="product-detail__image-wrap">
          <img className="product-detail__image" src={product.image} alt={product.name} />
        </div>
        <section className="product-detail__copy" aria-labelledby="product-title">
          <p className="eyebrow">From the Weekend Cakes collection</p>
          <h1 id="product-title">{product.name}</h1>
          <p className="product-detail__description">{product.description}</p>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__note">
            For sizing, availability, or a special request, please get in touch before ordering.
          </p>
          <BakeItemForm onAddToCart={addToCart} />
          <button
            className="button button--primary product-detail__request"
            type="button"
            onClick={() => navigate(`/order?cake=${encodeURIComponent(product.name)}`)}
          >
            Ask about this cake
          </button>
        </section>
      </div>
    </main>
  );
};

export default ProductDetails;
