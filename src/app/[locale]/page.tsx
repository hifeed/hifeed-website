import Header from '../../components/Header';
import Hero from '../../components/Hero';
import ProductHighlights from '../../components/ProductHighlights';
import Products from '../../components/Products';
import Palatability from '../../components/Palatability';
import Stories from '../../components/Stories';
import Simulator from '../../components/Simulator';
import Faq from '../../components/Faq';
import Consultation from '../../components/Consultation';
import Footer from '../../components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <ProductHighlights />
        <Products />
        <Palatability />
        <Stories />
        <Simulator />
        <Faq />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}
