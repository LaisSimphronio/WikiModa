import logo from '../../assets/images/logo-wm.png';
import './Header.css';

const NAV_ITEMS = [
  { label: 'HOME', href: '#' },
  { label: 'ESTILOS', href: '#', wide: true },
  { label: 'HISTÓRIA DA MODA', href: '#historia' },
  { label: 'ALÉM DA ETIQUETA E BRASILIDADES', href: '#' },
  { label: 'QUIZ', href: '#' },
  { label: 'SOBRE NÓS', href: '#sobre' },
];

export default function Header() {
  return (
    <header className="header">
      <a className="header__logo" href="#" aria-label="Wiki Moda">
        <img src={logo} alt="Logo Wiki Moda" />
      </a>
      <nav className="header__nav">
        {NAV_ITEMS.map(({ label, href, wide }) => (
          <a key={label} href={href} className={wide ? 'header__link header__link--wide' : 'header__link'}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
