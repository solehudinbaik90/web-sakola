/** Tampilkan tanggal dengan span yang sama seperti markup tema asli. */
export default function DateText({ date, showDay = true }) {
  if (!date) return null;
  return (
    <>
      {showDay && date.day ? <span className="_day">{date.day}, </span> : null}{' '}
      <span className="_date">{date.date}</span>{' '}
      <span className="_month"> {date.month}</span> <span className="_year">{date.year}</span>
    </>
  );
}
