import ContentPage from '../../components/ContentPage/ContentPage';
import Blocks from '../../components/Blocks/Blocks';
import { brasilidades } from '../../data/pages/brasilidades';

export default function BrasilidadesPage() {
  return (
    <ContentPage>
      <Blocks blocks={brasilidades} title="Além da Etiqueta e Brasilidades" />
    </ContentPage>
  );
}
