import { Link, NavLink } from 'react-router-dom';
import HeaderCartButton from './HeaderCartButton';

const Header = (props) => {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="Weekend Cakes home">
          <span>Weekend</span>
          <span className="brand__accent">Cakes</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Our cakes</NavLink>
          <NavLink to="/contact">Get in touch</NavLink>
        </nav>
        <HeaderCartButton onClick={props.onShowCart} />
      </div>
    </header>
  );
};

export default Header;
