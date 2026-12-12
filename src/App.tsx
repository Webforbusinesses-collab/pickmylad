import { useState } from 'react';
import { BranchesSection } from './components/BranchesSection';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingEnquiryButton } from './components/FloatingEnquiryButton';
import { Footer } from './components/Footer';
import { FreePickupBanner } from './components/FreePickupBanner';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenEnquiry = (preselectedService?: string) => {
    setSelectedService(preselectedService);
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main>
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />
        <FreePickupBanner onOpenEnquiry={handleOpenEnquiry} />
        <ServicesSection onOpenEnquiry={handleOpenEnquiry} />
        <VideoShowcaseSection />
        <BranchesSection />
        <WhyChooseUsSection onOpenEnquiry={handleOpenEnquiry} />
      </main>

      <Footer onOpenEnquiry={handleOpenEnquiry} />

      <FloatingEnquiryButton onClick={() => handleOpenEnquiry()} />

      <EnquiryModal
        isOpen={enquiryOpen}
        initialService={selectedService}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
