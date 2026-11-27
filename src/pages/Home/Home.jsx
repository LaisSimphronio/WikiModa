import Stage from '../../components/Stage/Stage';
import Header from '../../components/Header/Header';
import Hero from '../../components/hero/hero';
import StyleCarousel from '../../components/StyleCarousel/StyleCarousel';
import History from '../../components/History/history';
import About from '../../components/About/about';
import Footer from '../../components/Footer/footer';

export default function Home() {
  return (
    <Stage height={3228}>
      <Header />
      <Hero />
      <StyleCarousel />
      <History />
      <About />
      <Footer />
    </Stage>
  );
}