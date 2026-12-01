import { useState } from 'react';
import { addComment, getComments } from '../../services/commentService';
import Avatar from './Avatar';

/** Daftar & formulir komentar (disimpan di localStorage - demo). */
export default function CommentSection({ slug }) {
  const [comments, setComments] = useState(() => getComments(slug));

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const item = addComment(slug, { author: data.get('author'), email: data.get('email'), comment: data.get('comment') });
    setComments((c) => [...c, item]);
    form.reset();
  };

  return (
    <div id="komentar" className="box-content">
      <div className="_title">
        <h4>Komentar ({comments.length})</h4>
      </div>
      <div className="comments">
        {comments.length === 0 ? (
          <p>Saat ini belum ada komentar</p>
        ) : (
          <ul className="comment_text nolist">
            {comments.map((c) => (
              <li key={c.id} className="comment depth-1">
                <Avatar size={40} />
                <b>{c.author}</b>{' '}
                <span className="small">{new Date(c.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                <p>{c.comment}</p>
              </li>
            ))}
          </ul>
        )}

        <div id="respond" className="comment-respond">
          <h3 id="reply-title" className="comment-reply-title">
            Silahkan tulis komentar Anda
          </h3>
          <form id="commentform" className="comment-form" onSubmit={onSubmit}>
            <p className="comment-notes">Email Anda tidak akan dipublikasikan. Kolom yang bertanda bintang (*) wajib diisi</p>
            <p className="comment-form-comment">
              <label htmlFor="comment">Komentar*</label>
              <textarea id="comment" name="comment" cols="45" rows="8" required />
            </p>
            <p className="comment-form-author">
              <label htmlFor="author">Nama*</label>
              <input id="author" name="author" type="text" size="30" required />
            </p>
            <p className="comment-form-email">
              <label htmlFor="email">Email*</label>
              <input id="email" name="email" type="email" size="30" required />
            </p>
            <p className="form-submit">
              <input name="submit" type="submit" id="submit" className="submit" value="Kirim Komentar" />
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
