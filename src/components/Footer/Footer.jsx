import { Link } from 'react-router-dom';
import useCompact from '../../hooks/useCompact';
import './Footer.css';

const MENU = [
  { label: 'História da Moda', to: '/historia' },
  { label: 'Brasilidades', to: '/brasilidades' },
  { label: 'Quiz', to: '/quiz' },
  { label: 'Sobre Nós', to: '/sobre' },
];

/**
 * `top`: posição vertical do rodapé no palco (px do Figma).
 * `inFlow`: nas páginas de altura livre o rodapé vem logo depois do conteúdo.
 */
export default function Footer({ top = 2888, inFlow = false }) {
  const compact = useCompact(); // no celular/tablet o rodapé sempre fica em fluxo
  const flow = inFlow || compact;
  return (
    <footer className={flow ? 'footer footer--flow' : 'footer'} style={flow ? undefined : { top }}>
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