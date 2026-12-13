import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { EdgeBlurCarousel } from '@/components/EdgeBlurCarousel';
import { EventBookingForm } from '@/components/EventBookingForm';
import { ThreePillars } from '@/components/ThreePillars';
import { RentalForm } from '@/components/RentalForm';
import { Footer } from '@/components/Footer';
import { MeshDriftBackground } from '@/components/MeshDriftBackground';

export default function Home() {
  return (
    <main className="relative bg-[#050505] text-[#fafafa] selection:bg-gold-500 selection:text-dark-900 overflow-hidden">
      {/* Floating Island Navigation */}
      <Navbar />

      {/* Hero Section - Untouched */}
      <Hero />

      {/* Post-Hero Container with Fixed Mesh Drift WebGL Shader Background */}
      <div className="relative w-full overflow-hidden">
        <MeshDriftBackground className="fixed inset-0 -z-10 pointer-events-none opacity-50" />

        {/* Edge Blur Marquee Carousel (Celebrações) */}
        <EdgeBlurCarousel />

        {/* Event Booking Form with embedded old Carousel (Orçamento) */}
        <EventBookingForm />

        {/* Three Pillars with Doppelrand Architecture */}
        <ThreePillars />

        {/* Rental Section */}
        <RentalForm />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
