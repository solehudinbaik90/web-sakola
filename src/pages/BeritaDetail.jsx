import { Link, useParams } from 'react-router-dom';
import { getPostBySlug, getRelatedPosts, getOthers, getAuthor } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import ArticleBody from '../components/common/ArticleBody';
import DateText from '../components/common/DateText';
import PrintLink from '../components/common/PrintLink';
import ShareButtons from '../components/common/ShareButtons';
import Avatar from '../components/common/Avatar';
import BoxContent from '../components/common/BoxContent';
import CommentSection from '../components/common/CommentSection';
import { PostCard } from '../components/cards';
import NotFound from './NotFound';

/** Detail berita/artikel (alamat: /:slug). */
export default function BeritaDetail() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  useDocumentTitle(post && post.title);
  if (!post) return <NotFound />;

  const author = getAuthor(post.author.slug);
  const firstCat = post.categories[0];
  const crumbs = [...(firstCat ? [{ label: firstCat.name, to: `/category/${firstCat.slug}` }] : []), { label: post.title }];

  const after = (
    <>
      <div className="author box-content">
        <div className="_title">
          <h4>
            Penulis <Link to={`/author/${post.author.slug}`} rel="author">{post.author.name}</Link>
          </h4>
        </div>
        <div className="_content">
          <Avatar />
          {author ? author.bio : ''}
        </div>
      </div>
      <CommentSection slug={post.slug} />
      <OtherItems title="Berita Lainnya" items={getOthers('berita', slug)} renderItem={(p) => <PostCard key={p.slug} post={p} />} />
    </>
  );

  return (
    <SingleLayout typeClass="_post" title={post.title} crumbs={crumbs} hideShare related={getRelatedPosts(post, 4)} after={after}>
      <ul className="_detail flexcon wrap col-gap-20 row-gap-10 nolist">
        <li className="_date">
          <i className="fas fa-calendar" style={{ marginTop: -2 }} /> <DateText date={post.date} />
        </li>
        {post.categories.length > 0 && (
          <li className="_category">
            <i className="fas fa-tags" />{' '}
            {post.categories.map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`} rel="category tag">
                {c.name}
              </Link>
            ))}
          </li>
        )}
        <PrintLink />
        <li className="_share">
          <ShareButtons title={post.title} image={post.image} />
        </li>
      </ul>
      <ArticleBody image={post.image} alt={post.title} html={post.content} />
      {post.tags.length > 0 && (
        <div className="tags">
          <b>Tags</b>
          {post.tags.map((t) => (
            <Link key={t.slug} to={`/tag/${t.slug}`} rel="tag">
              {t.name}
            </Link>
          ))}
        </div>
      )}
    </SingleLayout>
  );
}
