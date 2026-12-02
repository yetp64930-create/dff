import { Header } from '@/components/Header';
import { StudentResults } from '@/components/StudentResults';
import { Testimonials } from '@/components/Testimonials';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Process } from '@/components/Process';
import { FreeResources } from '@/components/FreeResources';
import { FAQ } from '@/components/FAQ';
import { CallToAction } from '@/components/CallToAction';
import { Footer } from '@/components/Footer';
import { Interactive } from '@/components/Interactive';

export default function Home() {
  return (
    <>
      {/* 1. Header (Navbar) */}
      <Header />

      <main>
        {/* 2. Student Results (Compact Metrics Strip) */}
        <StudentResults />

        {/* 3. Student Reviews (Testimonials) */}
        <Testimonials />

        {/* 4. Existing Hero Section */}
        <Hero />

        {/* 5. Our Services (Four Services in One Vertical Column) */}
        <Services />

        {/* 6. Animated Four-Step Process Timeline */}
        <Process />

        {/* 7. Free Learning Resources Interactive Section */}
        <FreeResources />

        {/* 8. FAQ Accordion Section */}
        <FAQ />

        {/* 9. High-Converting CTA Banner */}
        <CallToAction />
      </main>

      {/* Modern Multi-Column Footer */}
      <Footer />

      {/* Floating WhatsApp and Live Chat Modal */}
      <Interactive />
    </>
  );
}
