import dynamic from 'next/dynamic';
import DemoNotice from '@/components/DemoNotice';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CoursesSection from '@/components/CoursesSection';
import RoomsSection from '@/components/RoomsSection';
import InstructorsSection from '@/components/InstructorsSection';
import Footer from '@/components/Footer';
import ScrollRevealObserver from '@/components/ScrollRevealObserver';

const TestimonialsSection = dynamic(() => import('@/components/TestimonialsSection'));
const BookingSection = dynamic(() => import('@/components/BookingSection'));
const PageTopButton = dynamic(() => import('@/components/PageTopButton'));

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollRevealObserver />
      <DemoNotice />
      <Header />
      <main id="top" className="flex-1">
        <HeroSection />
        <CoursesSection />
        <RoomsSection />
        <InstructorsSection />
        <TestimonialsSection />
        <BookingSection />
      </main>
      <PageTopButton />
      <Footer />
    </div>
  );
}
