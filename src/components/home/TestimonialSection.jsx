import Slider from '../common/Slider';
import SectionTitle from '../common/SectionTitle';

export default function TestimonialSection({ data }) {
  return (
    <div id="testi" data-aos="fade-up" className="container _wide flexcon column">
      <SectionTitle kicker={data.kicker} title={data.title} desc={data.desc} />
      <div data-aos="fade-up" data-aos-delay="750">
        <Slider variant="testi" className="_content" label="Testimoni">
          {data.items.map((t) => (
            <div key={t.name} className="_item flexcon column nm gap-20 center align-center">
              <img className="_img" src={t.image} alt={t.name} />
              <p className="__content">{t.text}</p>
              <div className="_user flexcon column nm">
                <b className="_name">{t.name}</b>
                <span className="_label medium">{t.label}</span>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
