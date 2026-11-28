import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo-wm.png';
import './About.css';

/** `inFlow`: na página /sobre a seção fica no fluxo normal, em vez de posicionada na Home. */
export default function About({ inFlow = false }) {
  return (
    <section className={inFlow ? 'about about--flow' : 'about'} id="sobre">
      <img className="about__logo" src={logo} alt="Logo Wiki Moda" />
      <div className="about__content title-accent">
        <h2>Sobre <b>Nós</b></h2>
        <div className="about__text">
          <p>
            A Wiki Moda nasceu com o objetivo de tornar o universo da moda mais acessível, informativo
            e diverso. Criamos este espaço para reunir informações sobre diferentes estilos, períodos
            históricos, tendências, culturas e formas de expressão por meio da moda.
          </p>
          <p>
            Mais do que falar sobre roupas, queremos mostrar como a moda está relacionada à
            identidade, à cultura e às transformações da sociedade. Explore, descubra novos estilos e
            conheça diferentes formas de enxergar e viver a moda.
          </p>
        </div>
        <Link className="btn" to="/quiz">Descubra seu estilo</Link>
      </div>
    </section>
  );
}