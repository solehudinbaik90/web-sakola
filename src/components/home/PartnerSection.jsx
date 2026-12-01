import Slider from '../common/Slider';

export default function PartnerSection({ partners }) {
  return (
    <div id="partner" data-aos="fade-up" className="container _wide flexcon column">
      <Slider variant="partner" className="" label="Mitra sekolah">
        {partners.map((src, i) => (
          <img key={src} src={src} alt={`Mitra ${i + 1}`} />
        ))}
      </Slider>
    </div>
  );
}
