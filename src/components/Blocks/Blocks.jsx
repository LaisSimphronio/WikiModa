import PhotoSlider from './PhotoSlider';
import PhotoStrip from './PhotoStrip';
import slugify from '../../utils/slugify';
import useCompact from '../../hooks/useCompact';
import './Blocks.css';

/** Texto simples ou lista de trechos { t, b?, accent?, href? } vindos do Figma. */
export function RichText({ text }) {
  if (typeof text === 'string') return text;
  return text.map((run, i) => {
    let node = run.t;
    if (run.href) node = <a href={run.href} target="_blank" rel="noreferrer">{node}</a>;
    if (run.b === true) node = <strong>{node}</strong>;
    if (run.b === false) node = <span className="regular">{node}</span>;
    if (run.accent) node = <span className="accent">{node}</span>;
    return <span key={i}>{node}</span>;
  });
}

const plainText = (text) => (typeof text === 'string' ? text : text.map((r) => r.t).join(''));

function Block({ block, title }) {
  const compact = useCompact();
  switch (block.type) {
    case 'h1':
      return <h1 className="block-h1"><RichText text={block.text} /></h1>;
    case 'h2':
      return <h2 className="block-h2" id={slugify(plainText(block.text))}><RichText text={block.text} /></h2>;
    case 'h3':
      return <h3 className="block-h3" id={slugify(plainText(block.text))}><RichText text={block.text} /></h3>;
    case 'p':
      return (
        <p
          className={block.bold ? 'block-p block-p--bold' : 'block-p'}
          style={block.size ? { fontSize: block.size, lineHeight: 1.6 } : undefined}
        >
          <RichText text={block.text} />
        </p>
      );
    case 'carousel':
      return <PhotoSlider images={block.images} label={title} />;
    case 'strip':
      return <PhotoStrip images={block.images} label={title} />;
    case 'banner':
      // Fica logo abaixo do título: carrega já, sem esperar o lazy-load.
      return <img className="block-banner" src={block.src} alt="" />;
    case 'image':
      return (
        <img
          className="block-image"
          src={block.src}
          alt=""
          loading="lazy"
          // Foto inteira, na proporção real do arquivo (o quadro do Figma cortava algumas, ex.: Catarina Mina).
          style={{ maxWidth: block.w }}
        />
      );
    case 'row':
      return (
        <div className="block-row">
          {block.columns.map((col, i) => {
            const grows = col.blocks.some((b) => b.type === 'strip');
            return (
              <div
                key={i}
                className="block-row__col"
                // no celular as colunas ficam empilhadas (ver Blocks.css)
                style={compact ? undefined : { flex: `${grows ? 1 : 0} 1 ${col.w}px` }}
              >
                <Blocks blocks={col.blocks} title={title} />
              </div>
            );
          })}
        </div>
      );
    default:
      return null;
  }
}

/** Renderiza a lista de blocos gerada do Figma (src/data/pages/*.js). */
export default function Blocks({ blocks, title }) {
  // O título mais próximo acima de cada galeria vira o rótulo dela para leitores de tela.
  let current = title;
  return (
    <div className="blocks">
      {blocks.map((block, i) => {
        if (block.type === 'h1' || block.type === 'h2' || block.type === 'h3') current = plainText(block.text);
        return <Block key={i} block={block} title={current} />;
      })}
    </div>
  );
}
