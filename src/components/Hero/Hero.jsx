import { Link } from 'react-router-dom';
import capa from '../../assets/images/capa.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__left">
        <div className="hero__top">
          <h1 className="hero__wordmark" aria-label="Wiki Moda">
            <span>WIKI</span>
            <span>MODA</span>
          </h1>
          <div className="hero__lead">
            <p>
              Conheça, descubra e entenda os diferentes estilos que fazem parte do universo da moda.
              Explore suas características, origens e influências, descubra a história por trás das
              tendências e conheça diferentes formas de se vestir que representam a diversidade e a
              identidade de cada pessoa.
            </p>
          </div>
        </div>
        <div className="hero__buttons">
          <Link className="btn" to="/quiz">Descubra seu estilo</Link>
          <Link className="btn" to="/sobre">Saiba mais</Link>
        </div>
      </div>

      <img className="hero__photo" src={capa} alt="" />
    </section>
  );
}
