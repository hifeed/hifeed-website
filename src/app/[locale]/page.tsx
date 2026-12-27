import Header from '../../components/Header';
import Hero from '../../components/Hero';
import TrustStrip from '../../components/TrustStrip';
import Challenges from '../../components/Challenges';
import Solution from '../../components/Solution';
import Benefits from '../../components/Benefits';
import Palatability from '../../components/Palatability';
import Impact from '../../components/Impact';
import Simulator from '../../components/Simulator';
import Stories from '../../components/Stories';
import Faq from '../../components/Faq';
import Consultation from '../../components/Consultation';
import Footer from '../../components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Challenges />
        <Solution />
        <Benefits />
        <Palatability />
        <Impact />
        <Simulator />
        <Stories />
        <Faq />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}
