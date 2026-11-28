import Stage from '../../components/Stage/Stage';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import StyleCarousel from '../../components/StyleCarousel/StyleCarousel';
import History from '../../components/History/History';
import About from '../../components/About/About';
import Footer from '../../components/Footer/Footer';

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