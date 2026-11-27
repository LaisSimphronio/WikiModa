import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Stage from '../Stage/Stage';
import Header from '../Header/Header';
import Footer from '../Footer/footer';
import { carouselItems } from '../../data/carouselItems';
import { styleResults } from '../../data/styleResults';
import './QuizResult.css';

/** Conta as respostas por estilo e ordena do mais votado ao menos votado (empate: quem apareceu primeiro). */
function rank(answers) {
  const count = {};
  const order = [];
  answers.forEach((s) => {
    if (!(s in count)) { count[s] = 0; order.push(s); }
    count[s] += 1;
  });
  return order
    .sort((a, b) => count[b] - count[a])
    .map((id) => ({ id, percent: Math.round((count[id] / answers.length) * 100) }));
}

export default function QuizResult({ answers, onRestart }) {
  const ranking = useMemo(() => rank(answers), [answers]);
  const winner = ranking[0];
  const info = styleResults[winner.id];
  const photo = carouselItems.find((s) => s.id === winner.id)?.image;

  return (
    <Stage height={1409}>
      <section className="quiz-result">
        <p className="quiz-result__eyebrow">Seu resultado</p>
        <h2 className="quiz-result__title title-accent">
          Seu estilo é <b>{info.name}</b>!
        </h2>

        <div className="quiz-result__body">
          {photo && <img className="quiz-result__photo" src={photo} alt={info.name} />}

          <div className="quiz-result__info">
            <p className="quiz-result__tagline">{info.tagline}</p>
            <p className="quiz-result__desc">{info.description}</p>

            <ul className="quiz-result__tags">
              {info.keywords.map((k) => <li key={k}>{k}</li>)}
            </ul>

            <h3 className="quiz-result__subtitle">Seus estilos mais fortes</h3>
            <ul className="quiz-result__bars">
              {ranking.slice(0, 3).map((r) => (
                <li key={r.id}>
                  <span className="quiz-result__bar-name">{styleResults[r.id].name}</span>
                  <span className="quiz-result__bar-track">
                    <span className="quiz-result__bar-fill" style={{ width: `${r.percent}%` }} />
                  </span>
                  <span className="quiz-result__bar-pct">{r.percent}%</span>
                </li>
              ))}
            </ul>

            <div className="quiz-result__buttons">
              <button type="button" className="btn" onClick={onRestart}>Refazer o quiz</button>
              <Link className="btn" to="/">Ver todos os estilos</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer top={1069} />
      <Header />
    </Stage>
  );
}