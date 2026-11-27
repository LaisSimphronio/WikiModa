import Stage from '../Stage/Stage';
import Header from '../Header/Header';
import Footer from '../Footer/footer';
import capa from '../../assets/images/capa02.png';
import './QuizIntro.css';

export default function QuizIntro({ onStart }) {
  return (
    <Stage height={1409}>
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
      <button type="button" className="btn quiz-intro__btn" onClick={onStart}>
        Descobrir o meu estilo
      </button>

      <Footer top={1069} />
      <Header />
    </Stage>
  );
}