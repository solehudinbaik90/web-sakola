import { Link } from 'react-router-dom';
import { getLatestPosts, getSite } from '../services/dataService';
import BoxContent from '../components/common/BoxContent';
import Img from '../components/common/Img';
import DateText from '../components/common/DateText';
import { PostCard } from '../components/cards';

/** Sidebar kolom kanan halaman detail. `related` hanya dipakai di detail berita. */
export default function Sidebar({ related = [] }) {
  const latest = getLatestPosts(5);
  const { sidebarWidget } = getSite();

  return (
    <div className="_col2 flexcon column gap-30 _right">
      {related.length > 0 && (
        <BoxContent title="Berita Terkait" as="h4" className="_related">
          <div className="list">
            {related.map((p) => (
              <div className="loop" key={p.slug}>
                <Link to={`/${p.slug}`} className="_pigura ofc" aria-label={p.title}>
                  <Img src={p.image} size="thumbnail" alt={p.title} />
                </Link>
                <div className="_content flexcon column nm gap-5">
                  <h3 className="elipsis clamp2">
                    <Link to={`/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <ul className="_detail flexcon wrap col-gap-15 row-gap-5 nolist">
                    <li className="_date">
                      <DateText date={p.date} />
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </BoxContent>
      )}

      <BoxContent title="Berita Terbaru" as="h4" className="_latest">
        <div className="list">
          {latest.map((p) => (
            <PostCard key={p.slug} post={p} showImage={false} />
          ))}
        </div>
      </BoxContent>

      <BoxContent title={sidebarWidget.title} as="h4" className="widgets">
        <div className="textwidget" dangerouslySetInnerHTML={{ __html: sidebarWidget.html }} />
      </BoxContent>
    </div>
  );
}
