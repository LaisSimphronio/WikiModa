import { useEffect, useState } from 'react';
import QuizIntro from '../../components/Quiz/QuizIntro';
import QuizQuestion from '../../components/Quiz/QuizQuestion';
import QuizResult from '../../components/Quiz/QuizResult';
import { quizQuestions } from '../../data/quizQuestions';

export default function Quiz() {
  // step 0 = tela inicial | 1..N = perguntas | N+1 = resultado
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const total = quizQuestions.length;

  useEffect(() => { window.scrollTo(0, 0); }, [step]);

  const answer = (style) => {
    setAnswers((a) => [...a, style]);
    setStep((s) => s + 1);
  };
  const restart = () => { setAnswers([]); setStep(0); };

  if (step === 0) return <QuizIntro onStart={() => setStep(1)} />;
  if (step <= total) return <QuizQuestion key={step} question={quizQuestions[step - 1]} onAnswer={answer} />;
  return <QuizResult answers={answers} onRestart={restart} />;
}