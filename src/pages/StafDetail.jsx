import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import Img from '../components/common/Img';
import ArticleBody from '../components/common/ArticleBody';
import { StafCard } from '../components/cards';
import NotFound from './NotFound';

export default function StafDetail() {
  const { slug } = useParams();
  const item = getBySlug('staf', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;

  return (
    <SingleLayout
      typeClass="_staf"
      title={item.title}
      shareImage={item.image}
      crumbs={[{ label: 'Staf & Guru', to: '/staf' }, { label: item.title }]}
      after={<OtherItems variant="threecard" title="Staf & Guru Lainnya" items={getOthers('staf', slug)} renderItem={(i) => <StafCard key={i.slug} item={i} />} />}
    >
      <div className="flexcon gap-20 align-start _info">
        <div className="_featured relative ofc">
          <Img src={item.image} alt={item.title} />
        </div>
        <ul className="_detail gridcon two-col gap-20 nolist">
          {item.details.map((d) => (
            <li key={d.label}>
              {d.label}
              <b>
                {d.href ? (
                  <a href={d.href} target="_blank" rel="noopener noreferrer">
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </b>
            </li>
          ))}
        </ul>
      </div>
      <ArticleBody html={item.content} featured={false} />
    </SingleLayout>
  );
}
