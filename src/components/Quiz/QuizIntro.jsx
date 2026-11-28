import Stage from '../Stage/Stage';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import capa from '../../assets/images/capa02.png';
import { quizQuestions } from '../../data/quizQuestions';
import './QuizIntro.css';

export default function QuizIntro({ onStart }) {
  return (
    <Stage height={1409}>
      <Header />

      {/* No desktop os filhos ficam posicionados no palco; no celular este bloco vira uma capa em fluxo. */}
      <section className="quiz-intro">
        <div className="quiz-intro__bg">
          <img src={capa} alt="" />
        </div>

        <h1 className="quiz-intro__title">Descubra seu estilo!</h1>
        <div className="quiz-intro__text">
          <p>
            Muito além das tendências, a moda é feita de escolhas, referências e maneiras de enxergar o
            mundo. Entre gostos, opiniões e pequenos detalhes, existe uma estética que pode traduzir um
            pouco de quem você é.
          </p>
          <p>Responda, descubra e explore. Afinal, seu estilo conta uma história e ela começa com você.</p>
        </div>
        <div className="quiz-intro__cta">
          <button type="button" className="btn btn--solid" onClick={onStart}>
            Descobrir o meu estilo
          </button>
          <p className="quiz-intro__meta">{quizQuestions.length} perguntas · cerca de 2 minutos</p>
        </div>
      </section>

      <Footer top={1069} />
    </Stage>
  );
}
