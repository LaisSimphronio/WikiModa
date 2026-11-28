import { Link } from 'react-router-dom';
import { timeline, arrows } from '../../data/timeline';
import useCompact from '../../hooks/useCompact';
import './History.css';

function Arrow({ left, top }) {
  return (
    <svg className="history__arrow" style={{ left, top }} width="42" height="15" viewBox="0 0 42 15" aria-hidden="true">
      <path d="M0 7.4H40M33 .6l7 6.8-7 6.8" fill="none" stroke="#000" strokeWidth="2.4" />
    </svg>
  );
}

export default function History() {
  // No celular/tablet os cards viram uma grade em fluxo (sem posição fixa).
  const compact = useCompact();
  return (
    <>
      <div className="history__intro title-accent" id="historia">
        <h2>Contexto Histórico da <b>Moda</b></h2>
        <p>Descubra como a moda se transformou ao longo dos séculos e acompanhou as mudanças da sociedade.</p>
      </div>

      <div className="history__cards">
      {timeline.map((card) => (
        <Link
          key={card.id}
          to={`/historia#${card.section}`}
          className={card.first ? 'history__card history__card--first' : 'history__card'}
          style={compact ? undefined : { left: card.left, width: card.width }}
        >
          <div className="history__period">{card.period}</div>
          <img src={card.icon} alt="" style={{ width: card.iconSize[0], height: card.iconSize[1] }} />
          <h3 style={card.nowrapTitle ? { whiteSpace: 'nowrap' } : undefined}>{card.title}</h3>
          <p>{card.text}</p>
        </Link>
      ))}
      </div>

      {arrows.map((a) => <Arrow key={a.left} {...a} />)}
    </>
  );
}
