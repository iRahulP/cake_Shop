import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main className="page-main not-found">
      <p className="eyebrow">A little detour</p>
      <h1>We can’t find that page.</h1>
      <p>Let’s get you back to something sweet.</p>
      <Link className="button button--primary" to="/">Browse the cakes</Link>
    </main>
  );
};

export default NotFound;
