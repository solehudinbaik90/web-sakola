export default function WelcomeSection({ data }) {
  return (
    <section id="welcome" data-aos="fade-up" className="container _wide flexcon gap-30">
      <div className="_image flexcon column nm gap-10 ofc">
        <img src={data.image} width="320" height="480" alt="Kepala Sekolah" />
      </div>
      <div className="_title _left nm-all">
        <h2>
          <span>{data.kicker}</span> {data.title}
        </h2>
        <p>{data.text}</p>
        <div className="_principle flexcon column nm">
          <h3>{data.name}</h3>
          <span>{data.role}</span>
        </div>
      </div>
    </section>
  );
}
