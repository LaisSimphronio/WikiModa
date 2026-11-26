import './Hero.css';

/**
 * `image`: foto de capa do Figma (grupo de pessoas, 953x631).
 * Exemplo: impo
 *rt capa from '../../assets/images/hero.jpg' e <Hero image={capa} />
 */
export default function Hero({ image }) {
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
          <a className="btn" href="#">Descubra seu estilo</a>
          <button className="btn" type="button">Saiba mais</button>
        </div>
      </div>

      {image ? (
        <img className="hero__photo" src={image} alt="" />
      ) : (
        <div className="hero__photo hero__photo--empty">[foto de capa do Figma — adicionar imagem]</div>
      )}
    </section>
  );
}
