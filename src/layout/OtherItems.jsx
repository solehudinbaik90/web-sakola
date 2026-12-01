import BoxContent from '../components/common/BoxContent';
import Slider from '../components/common/Slider';

/** Slider "... Lainnya" di bawah detail. */
export default function OtherItems({ title, items, renderItem, variant = 'twocard' }) {
  if (!items || !items.length) return null;
  return (
    <BoxContent id="other-post" title={title}>
      <Slider variant={variant} label={title}>
        {items.map((i) => renderItem(i))}
      </Slider>
    </BoxContent>
  );
}
