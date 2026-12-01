import { Link } from 'react-router-dom';

export default function CtaSection({ data }) {
  return (
    <div id="cta" data-aos="fade-up" className="container _wide flexcon column _thumb">
      <div className="_title nm-bottom">
        <h2>
          <span>{data.kicker}</span>
          {data.title}
        </h2>
        <p>{data.desc}</p>
        <Link to={data.button.to} className="bttn _big align-self-center">
          <i className="fas fa-chevron-right" />
          {data.button.label}
        </Link>
        <img className="_img" src={data.image} width="460" height="390" alt="Pendaftaran peserta didik baru" data-aos="fade-up" data-aos-delay="750" />
      </div>
    </div>
  );
}
