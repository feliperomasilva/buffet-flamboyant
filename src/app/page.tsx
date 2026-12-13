import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Carousel } from '@/components/Carousel';
import { EventBookingForm } from '@/components/EventBookingForm';
import { ThreePillars } from '@/components/ThreePillars';
import { RentalForm } from '@/components/RentalForm';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative bg-[#050505] text-[#fafafa] selection:bg-gold-500 selection:text-dark-900 overflow-hidden">
      {/* Floating Island Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Events Carousel */}
      <Carousel />

      {/* Event Booking Form (Right below carousel) */}
      <EventBookingForm />

      {/* Three Pillars with Doppelrand Architecture */}
      <ThreePillars />

      {/* Rental Section */}
      <RentalForm />

      {/* Footer */}
      <Footer />
    </main>
  );
}
