import { useEffect, useRef, useState } from 'react';
import Stage from '../Stage/Stage';
import { quizImages } from '../../data/quizImages';
import './QuizQuestion.css';

export default function QuizQuestion({ question, onAnswer }) {
  const [picked, setPicked] = useState(null);
  const timer = useRef(0);
  const images = question.imageFolder ? quizImages[question.imageFolder] || [] : [];

  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (index, style) => {
    if (picked !== null) return;
    setPicked(index);
    timer.current = setTimeout(() => onAnswer(style), 250); // pequena pausa para mostrar a escolha
  };

  return (
    <Stage height={question.height}>
      <h1 className="quiz-q__title">{question.title}</h1>

      {question.options.map((opt, i) => {
        const pos = { left: opt.x, top: opt.y, width: opt.w, height: opt.h };
        const picked_ = picked === i ? ' is-picked' : '';

        if (question.imageFolder) {
          return (
            <button
              key={i}
              type="button"
              className={`quiz-q__image${picked_}`}
              style={pos}
              onClick={() => choose(i, opt.style)}
              aria-label={`Opção ${i + 1}`}
            >
              {images[i] ? <img src={images[i]} alt="" draggable={false} /> : <span>{i + 1}</span>}
            </button>
          );
        }

        return (
          <button
            key={i}
            type="button"
            className={`quiz-q__option${picked_}`}
            style={pos}
            onClick={() => choose(i, opt.style)}
          >
            {opt.text}
          </button>
        );
      })}
    </Stage>
  );
}