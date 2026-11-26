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

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#121213]">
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
  );
}
