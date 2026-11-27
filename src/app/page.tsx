import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import WhyUsSection from '@/components/WhyUsSection';
import ServicesSection from '@/components/ServicesSection';
import StudioShowcase from '@/components/StudioShowcase';
import PortfolioSection from '@/components/PortfolioSection';
import ProductsSection from '@/components/ProductsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import InstagramSection from '@/components/InstagramSection';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import CartDrawer from '@/components/CartDrawer';
import TriageModal from '@/components/TriageModal';
import { CartProvider } from '@/context/CartContext';

export default function HomePage() {
  return (
    <CartProvider>
      <SmoothScroll>
        <main className="min-h-screen flex flex-col bg-[#121213] selection:bg-[#F8133C] selection:text-white">
          <h1 className="sr-only">
            Mantena Tattoo — Estúdio de tatuagem e piercing em Belo Horizonte com o tatuador
            Agnaldo Junior
          </h1>
          <Navbar />
          <HeroSection />
          <WhyUsSection />
          <ServicesSection />
          <StudioShowcase />
          <PortfolioSection />
          <ProductsSection />
          <TestimonialsSection />
          <InstagramSection />
          <Footer />
        </main>
        <CartDrawer />
        <TriageModal />
      </SmoothScroll>
    </CartProvider>
  );
}
