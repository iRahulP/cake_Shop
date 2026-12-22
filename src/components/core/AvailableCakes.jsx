import BakeItem from './cakeItems/BakeItem';
import { products } from '../../data/products';

const AvailableCakes = () => {
  return (
    <div className="product-grid">
      {products.map((cake) => (
    <BakeItem
      key={cake.id}
      product={cake}
    />
      ))}
    </div>
  );
};

export default AvailableCakes;
