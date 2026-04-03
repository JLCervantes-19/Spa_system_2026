import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import ServiciosGrid from '@/components/ServiciosGrid';
import BookingForm from '@/components/BookingForm';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Benefits />
      <ServiciosGrid />
      <BookingForm />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
