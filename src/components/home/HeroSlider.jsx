import { Link } from 'react-router-dom';
import { Splide, SplideSlide, PRESETS } from '../common/Slider';

/** Slider utama (hero) di bagian paling atas beranda. */
export default function HeroSlider({ slides }) {
  return (
    <section id="hero" className="mega cuz-in">
      <Splide className="mega" options={PRESETS.hero} aria-label="Slider utama">
        {slides.map((s, i) => (
          <SplideSlide key={i} className="_item">
            <div className="_image ofc" style={{ height: 700 }}>
              <img src={s.image} alt={s.alt} />
            </div>
            <div className="_content flexcon column gap-20 nm _stats">
              <h2 data-aos="fade-down">
                <span>{s.kicker}</span>
                {s.title}
              </h2>
              <p data-aos="fade-up" data-aos-delay="750">
                {s.text}
              </p>
              {s.cta && (
                <Link className="bttn _big align-self-start swap hover" to={s.cta.to} data-aos="fade-up" data-aos-delay="1000">
                  <i className="fas fa-chevron-right" />
                  {s.cta.label}
                </Link>
              )}
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </section>
  );
}
