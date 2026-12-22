import { Link } from 'react-router-dom';

const Footer = () => {
  return (
      <footer className="site-footer">
        <div className="site-footer__main">
          <div>
            <Link className="brand brand--footer" to="/">
              <span>Weekend</span>
              <span className="brand__accent">Cakes</span>
            </Link>
            <p className="site-footer__note">A little sweetness for the moments that bring us together.</p>
          </div>
          <div className="site-footer__links">
            <Link to="/">Browse cakes</Link>
            <Link to="/order">Request an order</Link>
            <a
              href="https://www.instagram.com/pranshu__bakery/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Weekend Cakes</span>
          <span>Made for sharing.</span>
        </div>
      </footer>
  );
};

export default Footer;