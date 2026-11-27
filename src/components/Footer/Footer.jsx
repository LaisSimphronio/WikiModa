import { Link } from 'react-router-dom';
import './Footer.css';

const MENU = [
  { label: 'História da Moda', href: '#historia' },
  { label: 'Brasilidades', href: '#' },
  { label: 'Quiz', to: '/quiz' },
  { label: 'Sobre Nós', href: '#sobre' },
];

/** `top`: posição vertical do rodapé no palco (px do Figma). */
export default function Footer({ top = 2888 }) {
  return (
    <footer className="footer" style={{ top }}>
      <div className="footer__inner">
        <div className="footer__brand">
          <Link className="footer__wordmark" to="/" aria-label="Wiki Moda">
            <span>WIKI</span>
            <span>MODA</span>
          </Link>
          <p className="footer__copy">
            Copyright © 2026 Wiki Moda.<br />Todos os direitos reservados.
          </p>
        </div>

        <div className="footer__cols">
          <div className="footer__col" style={{ width: 129 }}>
            <h4>Menu</h4>
            <nav className="footer__links">
              {MENU.map((m) =>
                m.to ? (
                  <Link key={m.label} to={m.to}>{m.label}</Link>
                ) : (
                  <a key={m.label} href={m.href}>{m.label}</a>
                )
              )}
            </nav>
          </div>
          <div className="footer__col" style={{ width: 219 }}>
            <h4>Endereço</h4>
            <p className="footer__address">Avenida Engenheiro Eusébio Stevaux, 823 – Santo Amaro, São Paulo</p>
          </div>
        </div>
      </div>
    </footer>
  );
}