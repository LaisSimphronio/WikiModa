import { useEffect, useRef, useState } from 'react';
import ContentPage from '../ContentPage/ContentPage';
import { quizImages } from '../../data/quizImages';
import './QuizQuestion.css';

const LETTERS = 'ABCDEFGHIJ';

/**
 * Uma pergunta do quiz.
 * `number`/`total`: posição para a barra de progresso. `onBack`: volta para a pergunta anterior.
 */
export default function QuizQuestion({ question, number, total, onAnswer, onBack }) {
  const [picked, setPicked] = useState(null);
  const timer = useRef(0);
  const images = question.imageFolder ? quizImages[question.imageFolder] || [] : [];

  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (index, style) => {
    if (picked !== null) return;
    setPicked(index);
    timer.current = setTimeout(() => onAnswer(style), 350); // pausa curta para mostrar a escolha
  };

  const progress = ((number - 1) / total) * 100;

  return (
    <ContentPage>
      <section className="quiz-q" aria-labelledby="quiz-q-title">
        <div className="quiz-q__top">
          <button type="button" className="quiz-q__back" onClick={onBack}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg>
            {number === 1 ? 'Início' : 'Voltar'}
          </button>
          <p className="quiz-q__count">
            Pergunta <b>{number}</b> de {total}
          </p>
        </div>
        <div
          className="quiz-q__progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={number - 1}
          aria-label="Progresso do quiz"
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <h1 className="quiz-q__title" id="quiz-q-title">{question.title}</h1>
        <p className="quiz-q__hint">
          {question.imageFolder ? 'Escolha a imagem que mais combina com você.' : 'Escolha a opção que mais combina com você.'}
        </p>

        {question.imageFolder ? (
          <ul className="quiz-q__pictures">
            {question.options.map((opt, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={picked === i ? 'quiz-q__picture is-picked' : 'quiz-q__picture'}
                  onClick={() => choose(i, opt.style)}
                  aria-label={`Opção ${LETTERS[i]}`}
                  disabled={picked !== null && picked !== i}
                >
                  {images[i] && <img src={images[i]} alt="" draggable={false} />}
                  <span className="quiz-q__letter" aria-hidden="true">{LETTERS[i]}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="quiz-q__options">
            {question.options.map((opt, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={picked === i ? 'quiz-q__option is-picked' : 'quiz-q__option'}
                  onClick={() => choose(i, opt.style)}
                  disabled={picked !== null && picked !== i}
                >
                  <span className="quiz-q__letter" aria-hidden="true">{LETTERS[i]}</span>
                  <span className="quiz-q__text">{opt.text}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </ContentPage>
  );
}
