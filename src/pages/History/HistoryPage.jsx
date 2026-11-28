import ContentPage from '../../components/ContentPage/ContentPage';
import Blocks from '../../components/Blocks/Blocks';
import { historia } from '../../data/pages/historia';

export default function HistoryPage() {
  return (
    <ContentPage>
      <Blocks blocks={historia} title="História da Moda" />
    </ContentPage>
  );
}
