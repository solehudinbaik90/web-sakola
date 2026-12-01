import { Link } from 'react-router-dom';
import Img from '../common/Img';
import DateText from '../common/DateText';

/** Kartu berita/artikel. size: medium (400x267) | regular (320x240). */
export default function PostCard({ post, size = 'medium', className = '', showExcerpt = true, showImage = true }) {
  const to = `/${post.slug}`;
  return (
    <div className={`loop ${className}`.trim()}>
      {showImage && (
        <Link to={to} className="_pigura ofc" aria-label={post.title}>
          <Img src={post.image} size={size} alt={post.title} />
        </Link>
      )}
      <div className="_content flexcon column nm gap-5">
        <div className="_category">
          {post.categories.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} rel="category tag">
              {c.name}
            </Link>
          ))}
        </div>
        <h3 className="elipsis clamp2">
          <Link to={to} title={post.title}>
            {post.title}
          </Link>
        </h3>
        <ul className="_detail flexcon wrap col-gap-15 row-gap-5 nolist">
          <li className="_date">
            <DateText date={post.date} />
          </li>
        </ul>
        {showExcerpt && (
          <div className="elipsis clamp3 _excerpt">
            <p>{post.excerpt}</p>
          </div>
        )}
        <Link to={to} title={post.title} className="_read-more">
          Selengkapnya »
        </Link>
      </div>
    </div>
  );
}
