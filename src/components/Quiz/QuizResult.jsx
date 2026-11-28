import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ContentPage from '../ContentPage/ContentPage';
import { carouselItems } from '../../data/carouselItems';
import { stylePages } from '../../data/stylePages';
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

/** Primeira foto do carrossel da página do estilo (sem o nome gravado); senão a foto da Home. */
function photoFor(id) {
  const page = stylePages.find((p) => p.id === id);
  const carousel = page?.blocks.find((b) => b.type === 'carousel');
  return carousel?.images[0] ?? carouselItems.find((s) => s.id === id)?.image;
}

export default function QuizResult({ answers, onRestart }) {
  const ranking = useMemo(() => rank(answers), [answers]);
  const winner = ranking[0];
  const info = styleResults[winner.id];
  const photo = photoFor(winner.id);

  return (
    <ContentPage>
      <section className="quiz-result" aria-labelledby="quiz-result-title">
        <div className="quiz-result__media">
          {photo && <img className="quiz-result__photo" src={photo} alt={`Look do estilo ${info.name}`} />}
        </div>

        <div className="quiz-result__info">
          <p className="quiz-result__eyebrow">Seu resultado</p>
          <h1 className="quiz-result__title" id="quiz-result-title">
            Seu estilo é <span className="accent">{info.name}</span>
          </h1>
          <p className="quiz-result__tagline">{info.tagline}</p>
          <p className="quiz-result__desc">{info.description}</p>

          <ul className="quiz-result__tags">
            {info.keywords.map((k) => <li key={k}>{k}</li>)}
          </ul>

          <h2 className="quiz-result__subtitle">Seus estilos mais fortes</h2>
          <ul className="quiz-result__bars">
            {ranking.slice(0, 3).map((r) => (
              <li key={r.id}>
                <Link className="quiz-result__bar-name" to={`/estilos/${r.id}`}>{styleResults[r.id].name}</Link>
                <span className="quiz-result__bar-track">
                  <span className="quiz-result__bar-fill" style={{ width: `${r.percent}%` }} />
                </span>
                <span className="quiz-result__bar-pct">{r.percent}%</span>
              </li>
            ))}
          </ul>

          <div className="quiz-result__buttons">
            <Link className="btn btn--solid" to={`/estilos/${winner.id}`}>Conhecer o estilo {info.name}</Link>
            <button type="button" className="btn" onClick={onRestart}>Refazer o quiz</button>
          </div>
        </div>
      </section>
    </ContentPage>
  );
}
