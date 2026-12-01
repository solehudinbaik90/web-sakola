import { Link } from 'react-router-dom';
import { getSite, getPostBySlug } from '../services/dataService';
import SocialLinks from '../components/common/SocialLinks';

export default function Footer() {
  const site = getSite();
  const latest = site.footer.latest.map(getPostBySlug).filter(Boolean);
  const year = new Date().getFullYear();

  return (
    <>
      <section id="footer" className="container flexcon gap-40 justify-between _wide">
        <div className="flexcon column gap-30">
          <div className="widget-sekolah widgets">
            <div className="_content flexcon column gap-20">
              <img className="_logo" src="/img/logo-white.webp" width="390" height="70" alt={`Logo ${site.name}`} />
              <ul className="flexcon column nolist">
                <li className="flexcon align-start gap-10">
                  <i className="fas fa-map-marked-alt" style={{ marginTop: 4 }} /> {site.address}
                </li>
                {site.contact.map((c) => (
                  <li className="flexcon align-center gap-10" key={c.label}>
                    <i className={c.icon} style={c.icon.includes('whatsapp') ? { fontSize: 17 } : undefined} />
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                      {c.value}
                    </a>
                  </li>
                ))}
              </ul>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="flexcon column gap-30">
          <div className="widgets">
            <h4>{site.footer.latestTitle}</h4>
            <ul>
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flexcon column gap-30">
          <div className="widgets">
            <h4>{site.footer.widgetTitle}</h4>
            <div className="textwidget" dangerouslySetInnerHTML={{ __html: site.footer.widgetHtml }} />
          </div>
        </div>
      </section>

      <footer id="copyright" className="flexcon column justify-center nm">
        <h5>
          <b>
            © {year} {site.name}.
          </b>{' '}
          {site.tagline}
        </h5>
        <div className="small">
          Dibangun dengan React JS. Desain mengacu pada tema <strong>Sakola</strong> oleh MSoleh.
        </div>
      </footer>
    </>
  );
}
