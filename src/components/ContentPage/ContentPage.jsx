import Stage from '../Stage/Stage';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './ContentPage.css';

/** Moldura das páginas de texto: cabeçalho, conteúdo com altura livre e rodapé logo abaixo. */
export default function ContentPage({ children }) {
  return (
    <Stage>
      <Header />
      <main className="content-page">{children}</main>
      <Footer inFlow />
    </Stage>
  );
}
