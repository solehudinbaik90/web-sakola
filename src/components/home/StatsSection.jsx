export default function StatsSection({ stats }) {
  return (
    <section id="stats" data-aos="fade-up" className="container _wide _hero">
      <ul className="_content flexcon align-center cuz-in">
        {stats.map((s) => (
          <li className="_item" key={s.label}>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
