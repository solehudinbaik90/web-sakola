import SectionTitle from '../common/SectionTitle';
import Slider from '../common/Slider';

/**
 * Section beranda generik: judul + tombol "Lihat Semua" + slider kartu.
 * Dipakai oleh Program, Staf, Fasilitas, Ekskul, Galeri, dan Berita.
 */
export default function SliderSection({ id, data, variant, items, renderItem, slideClassName = '', thumbImage = false, contentClass = '' }) {
  return (
    <div id={id} data-aos="fade-up" className={`container _wide flexcon column${thumbImage ? ' _thumb' : ''}`}>
      <SectionTitle left kicker={data.kicker} title={data.title} desc={data.desc} moreTo={data.moreTo} moreLabel="Lihat Semua">
        {thumbImage && data.image ? (
          <img className="_img" src={data.image} width="600" height="360" alt={data.title} data-aos="fade-up" data-aos-delay="750" />
        ) : null}
      </SectionTitle>
      <div data-aos="fade-up" data-aos-delay="750" className={contentClass}>
        <Slider variant={variant} slideClassName={slideClassName} label={data.title}>
          {items.map((item) => renderItem(item))}
        </Slider>
      </div>
    </div>
  );
}
