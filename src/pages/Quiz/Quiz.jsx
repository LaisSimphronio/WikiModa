import { useState } from 'react';
import QuizIntro from '../../components/Quiz/QuizIntro';
import QuizQuestion from '../../components/Quiz/QuizQuestion';
import QuizResult from '../../components/Quiz/QuizResult';
import { quizQuestions } from '../../data/quizQuestions';

export default function Quiz() {
  // answers.length = quantas perguntas já foram respondidas
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const total = quizQuestions.length;
  const step = answers.length;

  const top = () => window.scrollTo(0, 0);
  const answer = (style) => { setAnswers((a) => [...a, style]); top(); };
  const back = () => {
    if (step === 0) setStarted(false);
    else setAnswers((a) => a.slice(0, -1));
    top();
  };
  const restart = () => { setAnswers([]); setStarted(false); top(); };

  if (!started) return <QuizIntro onStart={() => { setStarted(true); top(); }} />;
  if (step < total) {
    return (
      <QuizQuestion
        key={step}
        question={quizQuestions[step]}
        number={step + 1}
        total={total}
        onAnswer={answer}
        onBack={back}
      />
    );
  }
  return <QuizResult answers={answers} onRestart={restart} />;
}
