import Slider from '../common/Slider';
import SectionTitle from '../common/SectionTitle';

export default function BenefitSection({ data }) {
  return (
    <div id="benefit" data-aos="fade-up" className="container _wide flexcon column">
      <SectionTitle kicker={data.kicker} title={data.title} desc={data.desc} />
      <div data-aos="fade-up" data-aos-delay="750">
        <Slider variant="benefit" className="_content" label="Keunggulan sekolah">
          {data.items.map((it) => (
            <div key={it.title} className="_item flexcon column nm gap-20 center">
              <i className={`_icon ${it.icon}`} />
              <h3 className="_title">{it.title}</h3>
              <p className="_desc">{it.desc}</p>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
