import { Link } from 'react-router-dom';
import useScrolled from '../../hooks/useScrolled';

/** Tombol melayang "PPDB" - bergeser ke kiri setelah scroll 140px. */
export default function PpdbButton() {
  const moved = useScrolled(140);
  return (
    <Link to="/ppdb">
      <button type="button" className={`ppdb-bttn${moved ? ' _left' : ''}`} title="PPDB">
        <i className="fas fa-graduation-cap" /> PPDB
      </button>
    </Link>
  );
}
