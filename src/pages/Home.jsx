import { getHome, getManyBySlug } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import HeroSlider from '../components/home/HeroSlider';
import StatsSection from '../components/home/StatsSection';
import WelcomeSection from '../components/home/WelcomeSection';
import InformationSection from '../components/home/InformationSection';
import BenefitSection from '../components/home/BenefitSection';
import SliderSection from '../components/home/SliderSection';
import TestimonialSection from '../components/home/TestimonialSection';
import PartnerSection from '../components/home/PartnerSection';
import CtaSection from '../components/home/CtaSection';
import { ProgramCard, StafCard, FasilitasCard, EkskulCard, GaleriCard, PostCard } from '../components/cards';
import { getSite } from '../services/dataService';

/** Beranda: urutan section sama persis dengan tema asli. */
export default function Home() {
  const home = getHome();
  useDocumentTitle();

  return (
    <main id="home-content" role="main">
      <h1 className="xeo">{getSite().title}</h1>
      <HeroSlider slides={home.hero} />
      <StatsSection stats={home.stats} />
      <WelcomeSection data={home.welcome} />
      <InformationSection info={home.info} />
      <BenefitSection data={home.benefit} />
      <SliderSection id="program" data={home.program} variant="threecard" thumbImage contentClass="_content" items={getManyBySlug('program', home.program.slugs)} renderItem={(i) => <ProgramCard key={i.slug} item={i} />} />
      <SliderSection id="staff" data={home.staff} variant="fourcard" items={getManyBySlug('staf', home.staff.slugs)} renderItem={(i) => <StafCard key={i.slug} item={i} />} />
      <SliderSection id="facilities" data={home.facilities} variant="twocard" slideClassName="list" items={getManyBySlug('fasilitas', home.facilities.slugs)} renderItem={(i) => <FasilitasCard key={i.slug} item={i} />} />
      <SliderSection id="ekskul" data={home.ekskul} variant="twocard" slideClassName="list" items={getManyBySlug('ekskul', home.ekskul.slugs)} renderItem={(i) => <EkskulCard key={i.slug} item={i} />} />
      <SliderSection id="gallery" data={home.gallery} variant="threecard" items={getManyBySlug('galeri', home.gallery.slugs)} renderItem={(i) => <GaleriCard key={i.slug} item={i} />} />
      <TestimonialSection data={home.testimonial} />
      <SliderSection id="news" data={home.news} variant="fourcard" items={getManyBySlug('berita', home.news.slugs)} renderItem={(p) => <PostCard key={p.slug} post={p} size="regular" />} />
      <PartnerSection partners={home.partners} />
      <CtaSection data={home.cta} />
    </main>
  );
}
