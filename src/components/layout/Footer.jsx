import { Link } from 'react-router-dom';
import Container from '../common/Container.jsx';
import { CATEGORIES } from '../../utils/helpers.js';
import logo from '../../assets/logo.svg';

function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-inner">
        <div>
          <div className="logo">
            <img src={logo} alt="" width="28" height="28" />
            TechMarket
          </div>
          <p className="footer-text">Электроника с доставкой по Казахстану</p>
        </div>
        <nav className="footer-links" aria-label="Категории">
          {Object.keys(CATEGORIES).map((key) => (
            <Link key={key} to={`/products?category=${key}`}>
              {CATEGORIES[key]}
            </Link>
          ))}
        </nav>
      </Container>
      <Container>
        <p className="copyright">© 2026 TechMarket. Все права защищены.</p>
      </Container>
    </footer>
  );
}

export default Footer;
