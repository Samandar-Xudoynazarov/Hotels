'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/hotel/HeroSection';
import LocationSections from '@/components/hotel/LocationSections';
import AIChatModal from '@/components/chat/AIChatModal';
import FloatingAIButton from '@/components/chat/FloatingAIButton';

export default function HomePage() {
  const [aiModalOpen, setAiModalOpen] = useState(false);

  const openAI = () => setAiModalOpen(true);
  const closeAI = () => setAiModalOpen(false);

  return (
    <main className="min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Hero with location switcher */}
      <HeroSection onOpenAI={openAI} />

      {/* Hotel rooms & info sections per city */}
      <LocationSections />

      {/* Footer */}
      <Footer />

      {/* Floating AI button (shown when modal is closed) */}
      {!aiModalOpen && (
        <FloatingAIButton onClick={openAI} />
      )}

      {/* AI Chat Modal */}
      <AIChatModal isOpen={aiModalOpen} onClose={closeAI} />
    </main>
  );
}
