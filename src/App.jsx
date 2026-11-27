import useStageScale from './hooks/useStageScale';
import Header from './components/Header/Header';
import Hero from './components/hero/hero';
import StyleCarousel from './components/StyleCarousel/StyleCarousel';
import History from './components/History/History';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import capa from './assets/images/capa.png';




// Tamanho do frame "Home" no Figma
const DESIGN_WIDTH = 1512;
const DESIGN_HEIGHT = 3228;

export default function App() {
  // O layout é fiel ao Figma (1512px) e é escalado para caber na largura da tela.
  const scale = useStageScale(DESIGN_WIDTH);

  return (
    <div className="wrap" style={{ height: DESIGN_HEIGHT * scale }}>
      <div
        className="stage"
        style={{ width: DESIGN_WIDTH, height: DESIGN_HEIGHT, transform: `scale(${scale})` }}
      >
        <Header />
        <Hero image={capa}/>
        <StyleCarousel />
        <History />
        <About />
        <Footer />
      </div>
    </div>
  );
}