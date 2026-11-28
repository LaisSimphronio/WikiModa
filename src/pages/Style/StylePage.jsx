import { Navigate, useParams } from 'react-router-dom';
import ContentPage from '../../components/ContentPage/ContentPage';
import Blocks from '../../components/Blocks/Blocks';
import { stylePages } from '../../data/stylePages';

export default function StylePage() {
  const { id } = useParams();
  const page = stylePages.find((p) => p.id === id);
  if (!page) return <Navigate to="/" replace />;

  return (
    <ContentPage>
      <Blocks key={page.id} blocks={page.blocks} title={`Estilo ${page.label}`} />
    </ContentPage>
  );
}
