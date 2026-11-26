import './Footer.css';

const MENU = [
  { label: 'História da Moda', href: '#historia' },
  { label: 'Brasilidades', href: '#' },
  { label: 'Quiz', href: '#' },
  { label: 'Sobre Nós', href: '#sobre' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <a className="footer__wordmark" href="#" aria-label="Wiki Moda">
            <span>WIKI</span>
            <span>MODA</span>
          </a>
          <p className="footer__copy">
            Copyright © 2026 Wiki Moda.<br />Todos os direitos reservados.
          </p>
        </div>

        <div className="footer__cols">
          <div className="footer__col" style={{ width: 129 }}>
            <h4>Menu</h4>
            <nav className="footer__links">
              {MENU.map((m) => <a key={m.label} href={m.href}>{m.label}</a>)}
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
