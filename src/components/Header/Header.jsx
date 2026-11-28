import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo-wm.png';
import { stylePages } from '../../data/stylePages';
import './Header.css';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ESTILOS', menu: true },
  { label: 'HISTÓRIA DA MODA', to: '/historia' },
  { label: 'ALÉM DA ETIQUETA E BRASILIDADES', to: '/brasilidades' },
  { label: 'QUIZ', to: '/quiz' },
  { label: 'SOBRE NÓS', to: '/sobre' },
];

/** Item "ESTILOS": abre a lista de estilos (Figma: componente "menu"). */
function StylesMenu() {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    // Desktop: passar o mouse abre via CSS (:hover); clique/teclado controlam `open`.
    // Celular: dentro do menu hambúrguer, funciona como sanfona.
    <div className={open ? 'header__menu is-open' : 'header__menu'} ref={boxRef}>
      <button
        type="button"
        className="header__link"
        aria-expanded={open}
        aria-controls="menu-estilos"
        onClick={() => setOpen((v) => !v)}
      >
        ESTILOS
      </button>
      <ul className="header__dropdown" id="menu-estilos">
        {stylePages.map((s) => (
          <li key={s.id}>
            <Link to={`/estilos/${s.id}`}>{s.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setNavOpen(false); }, [pathname]);

  return (
    <header className={navOpen ? 'header is-open' : 'header'}>
      <Link className="header__logo" to="/" aria-label="Wiki Moda">
        <img src={logo} alt="Logo Wiki Moda" />
      </Link>

      {/* Só aparece no celular/tablet */}
      <button
        type="button"
        className="header__toggle"
        aria-expanded={navOpen}
        aria-controls="menu-principal"
        aria-label={navOpen ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setNavOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>

      <nav className="header__nav" id="menu-principal">
        {NAV_ITEMS.map(({ label, to, menu }) =>
          menu ? (
            <StylesMenu key={label} />
          ) : (
            <Link key={label} to={to} className="header__link">{label}</Link>
          )
        )}
      </nav>
    </header>
  );
}
