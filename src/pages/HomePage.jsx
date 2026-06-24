import Navbar from '../components/Navbar';
import HeroCarousel from '../components/HeroCarousel';
import CategorySlider from '../components/CategorySlider';
import RestaurantsSection from '../components/RestaurantsSection';
import OffersSection from '../components/OffersSection';
import ServicesSection from '../components/ServicesSection';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';

function HomePage() {
  return (
    <>
      <Navbar />
      <HeroCarousel />
      <CategorySlider />
      <RestaurantsSection />
      <OffersSection />
      <ServicesSection />
      <Footer />
      <ChatWidget />
    </>
  );
}

export default HomePage;
