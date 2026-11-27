import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo-wm.png';
import './Header.css';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ESTILOS', href: '#', wide: true },
  { label: 'HISTÓRIA DA MODA', href: '#historia' },
  { label: 'ALÉM DA ETIQUETA E BRASILIDADES', href: '#' },
  { label: 'QUIZ', to: '/quiz' },
  { label: 'SOBRE NÓS', href: '#sobre' },
];

export default function Header() {
  return (
    <header className="header">
      <Link className="header__logo" to="/" aria-label="Wiki Moda">
        <img src={logo} alt="Logo Wiki Moda" />
      </Link>
      <nav className="header__nav">
        {NAV_ITEMS.map(({ label, href, to, wide }) => {
          const className = wide ? 'header__link header__link--wide' : 'header__link';
          return to ? (
            <Link key={label} to={to} className={className}>{label}</Link>
          ) : (
            <a key={label} href={href} className={className}>{label}</a>
          );
        })}
      </nav>
    </header>
  );
}