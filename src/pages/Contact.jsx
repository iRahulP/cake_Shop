import { useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CartContext from '../components/store/CartContext';
import { formatPrice } from '../data/products';

const Contact = () => {
  const cartCtx = useContext(CartContext);
  const [searchParams] = useSearchParams();
  const requestedCake = searchParams.get('cake');

  return (
    <main className="page-main contact-page">
      <p className="eyebrow">Let’s make it a little sweeter</p>
      <h1>Request an order</h1>
      <p className="contact-page__intro">
        Tell us what you have in mind and we’ll confirm availability and the details with you.
        No payment is taken on this site.
      </p>
      {(requestedCake || cartCtx.items.length > 0) && (
        <section className="request-summary" aria-labelledby="request-summary-title">
          <h2 id="request-summary-title">Your request</h2>
          {requestedCake && <p>{requestedCake}</p>}
          {cartCtx.items.length > 0 && (
            <ul>
              {cartCtx.items.map((item) => (
                <li key={item.id}>
                  <span>{item.name} × {item.amount}</span>
                  <span>{formatPrice(item.price * item.amount)}</span>
                </li>
              ))}
            </ul>
          )}
          {cartCtx.items.length > 0 && (
            <p className="request-summary__total">
              Current estimate <strong>{formatPrice(cartCtx.totalAmount)}</strong>
            </p>
          )}
          <p className="request-summary__note">
            This is a request summary only. The bakery will confirm final pricing and availability.
          </p>
        </section>
      )}
      <div className="contact-options">
        <a
          className="contact-option"
          href="https://www.instagram.com/pranshu__bakery/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-option__number">01</span>
          <span>
            <strong>Message us on Instagram</strong>
            <span>@pranshu__bakery</span>
          </span>
          <span className="contact-option__arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="contact-page__footnote">
        Please include the cake you’re interested in and your preferred date when you reach out.
      </p>
      <Link className="text-link" to="/">Back to all cakes <span aria-hidden="true">→</span></Link>
    </main>
  );
};

export default Contact;
