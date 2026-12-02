import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Process } from '@/components/Process';
import { FreeResources } from '@/components/FreeResources';
import { StudentResults } from '@/components/StudentResults';
import { Testimonials } from '@/components/Testimonials';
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
        {/* 2. Hero Section immediately after Header */}
        <Hero />

        {/* 3. Our Services (Four Services in One Vertical Column) */}
        <Services />

        {/* 4. Animated Four-Step Process Timeline */}
        <Process />

        {/* 5. Helpful Resources Interactive Section */}
        <FreeResources />

        {/* 6. Verified Student Results (After Helpful Resources) */}
        <StudentResults />

        {/* 7. What Our Students Say (Before FAQs) */}
        <Testimonials />

        {/* 8. FAQ Accordion Section */}
        <FAQ />

        {/* 9. Final Consultation CTA Banner */}
        <CallToAction />
      </main>

      {/* Modern Multi-Column Footer */}
      <Footer />

      {/* Floating WhatsApp and Live Chat Modal */}
      <Interactive />
    </>
  );
}
