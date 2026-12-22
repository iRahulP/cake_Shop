import AvailableCakes from './AvailableCakes';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/optimized/hero-cake.jpg';

const Shop = () => {
  return (
    <main>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">A little joy, made to share</p>
          <h1>Cakes for the moments you gather.</h1>
          <p className="hero__intro">
            Find a favorite for your table, then get in touch to request an order.
          </p>
          <a className="button button--primary" href="#cakes">
            Explore the cakes <span aria-hidden="true">↓</span>
          </a>
          <p className="hero__note">Thoughtful bakes for birthdays, milestones, and just because.</p>
        </div>
        <div className="hero__image-wrap">
          <img
            className="hero__image"
            src={heroImage}
            alt="Fruit-topped cake with cream frosting"
            fetchPriority="high"
          />
          <span className="hero__image-note">Something lovely for your next gathering</span>
        </div>
      </section>
      <section className="catalog-section" id="cakes" aria-labelledby="catalog-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From our cake table</p>
            <h2 id="catalog-title">Find your celebration cake</h2>
          </div>
          <p>Browse the collection and ask us about the details.</p>
        </div>
        <AvailableCakes />
      </section>
      <section className="order-banner">
        <div>
          <p className="eyebrow">Have something in mind?</p>
          <h2>Let’s talk cake.</h2>
        </div>
        <Link className="button button--light" to="/order">Request an order</Link>
      </section>
    </main>
  );
};

export default Shop;
