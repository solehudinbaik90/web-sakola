// Avatar bawaan (pengganti Gravatar yang tidak ikut ter-bundle).
const DEFAULT_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><rect width='96' height='96' fill='#cbd2dc'/><circle cx='48' cy='38' r='17' fill='#fff'/><path d='M14 96c2-22 16-34 34-34s32 12 34 34z' fill='#fff'/></svg>"
  );

export default function Avatar({ size = 96, alt = '' }) {
  return <img className="avatar photo" src={DEFAULT_AVATAR} width={size} height={size} alt={alt} />;
}
