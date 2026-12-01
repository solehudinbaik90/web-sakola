import { Link } from 'react-router-dom';
import { getManyBySlug } from '../../services/dataService';
import { PengumumanCard, AgendaCard, PostCard } from '../cards';

function Box({ title, moreTo, moreLabel, children }) {
  return (
    <div className="_item box-content">
      <div className="_title">
        <h2>{title}</h2>
      </div>
      <div className="flexcon column gap-10">{children}</div>
      <Link className="_more" to={moreTo}>
        {moreLabel}
      </Link>
    </div>
  );
}

/** Tiga kolom: Pengumuman, Agenda, Berita. */
export default function InformationSection({ info }) {
  return (
    <section id="information" data-aos="fade-up" className="container _wide flexcon gap-20">
      <Box title={info.pengumuman.title} moreTo="/pengumuman" moreLabel={info.pengumuman.moreLabel}>
        {getManyBySlug('pengumuman', info.pengumuman.slugs).map((i) => (
          <PengumumanCard key={i.slug} item={i} />
        ))}
      </Box>
      <Box title={info.agenda.title} moreTo="/agenda" moreLabel={info.agenda.moreLabel}>
        {getManyBySlug('agenda', info.agenda.slugs).map((i) => (
          <AgendaCard key={i.slug} item={i} />
        ))}
      </Box>
      <Box title={info.berita.title} moreTo="/index-berita" moreLabel={info.berita.moreLabel}>
        {getManyBySlug('berita', info.berita.slugs).map((p) => (
          <PostCard key={p.slug} post={p} className="_berita" />
        ))}
      </Box>
    </section>
  );
}
