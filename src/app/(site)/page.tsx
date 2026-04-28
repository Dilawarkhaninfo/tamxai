import { AnimatedBackground } from '@/components/home/AnimatedBackground';
import { AtomicSphere } from '@/components/home/AtomicSphere';
import { HeroSection } from '@/components/home/HeroSection';
import { HeroScrollController } from '@/components/home/HeroScrollController';
import { ServicesSection } from '@/components/home/ServicesSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { TrustedBySection } from '@/components/home/TrustedBySection';
import { CTASection } from '@/components/home/CTASection';
import { HomeVideoSection } from '@/components/home/HomeVideoSection';

export default function Home() {
  return (
    <div className="relative">
      <main>
        <AnimatedBackground />
        <HeroScrollController />

        <div className="relative w-full h-screen z-40 overflow-hidden" id="hero-section">
          <h2
            id="hero-company"
            className="absolute top-1/4 left-1/2 -translate-x-1/2 text-[18vw] sm:text-[14vw] font-bold text-nowrap text-center opacity-[0.03] pointer-events-none select-none"
          >
            TAMX.AI &nbsp; TAMX.AI &nbsp; TAMX.AI
          </h2>

          <AtomicSphere />
          <HeroSection />
        </div>

        <HomeVideoSection />

        <div className="pt-40 sm:pt-60 overflow-x-hidden relative z-20">
          <div className="relative flex flex-col mb-40 sm:mb-60 gap-20 sm:gap-32 w-main m-auto">
            <ServicesSection />
            <TestimonialsSection />
            <TrustedBySection />
            <FaqSection />
            <CTASection />
          </div>
        </div>
      </main>
    </div>
  );
}
