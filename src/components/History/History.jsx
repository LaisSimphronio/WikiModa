import { timeline, arrows} from '../../data/timeline';
import './History.css';

function Arrow({ left, top }) {
  return (
    <svg className="history__arrow" style={{ left, top }} width="42" height="15" viewBox="0 0 42 15" aria-hidden="true">
      <path d="M0 7.4H40M33 .6l7 6.8-7 6.8" fill="none" stroke="#000" strokeWidth="2.4" />
    </svg>
  );
}

export default function History() {
  return (
    <>
      <div className="history__intro title-accent" id="historia">
        <h2>Contexto Histórico da <b>Moda</b></h2>
        <p>Descubra como a moda se transformou ao longo dos séculos e acompanhou as mudanças da sociedade.</p>
      </div>

      {timeline.map((card) => (
        <article
          key={card.id}
          className={card.first ? 'history__card history__card--first' : 'history__card'}
          style={{ left: card.left, width: card.width }}
        >
          <div className="history__period">{card.period}</div>
          <img src={card.icon} alt="" style={{ width: card.iconSize[0], height: card.iconSize[1] }} />
          <h3 style={card.nowrapTitle ? { whiteSpace: 'nowrap' } : undefined}>{card.title}</h3>
          <p>{card.text}</p>
        </article>
      ))}

      {arrows.map((a) => <Arrow key={a.left} {...a} />)}
    </>
  );
}
