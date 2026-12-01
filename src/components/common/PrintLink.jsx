/** Tautan "Cetak" - memakai dialog cetak browser (gaya cetak ada di App.css). */
export default function PrintLink() {
  return (
    <li className="_print">
      <i className="fas fa-print" />{' '}
      <a
        href="#cetak"
        id="printBttn"
        onClick={(e) => {
          e.preventDefault();
          window.print();
        }}
      >
        Cetak
      </a>
    </li>
  );
}
