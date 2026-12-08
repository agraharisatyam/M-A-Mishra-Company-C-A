import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AiAssistantModal from './components/AiAssistantModal';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import IndustriesPage from './pages/IndustriesPage';
import KnowledgeCentrePage from './pages/KnowledgeCentrePage';
import EnquiryPage from './pages/EnquiryPage';
import ClientPortalPage from './pages/ClientPortalPage';
import BlogsPage from './pages/BlogsPage';

export default function App() {
  const [isAiOpen, setIsAiOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#F4F5F7] text-[#263445]">
        <Navbar onOpenAi={() => setIsAiOpen(true)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenAi={() => setIsAiOpen(true)} />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/knowledge" element={<KnowledgeCentrePage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/enquiry" element={<EnquiryPage />} />
            <Route path="/portal" element={<ClientPortalPage />} />
          </Routes>
        </main>
        <Footer />
        <motion.button
          onClick={() => setIsAiOpen(true)}
          aria-label="Open AI Assistant"
          animate={{ y: [0, -8, 0], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="fixed right-7 bottom-7 z-40 flex flex-col items-center group cursor-pointer"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#B69A72] bg-[#172B45] shadow-2xl transition group-hover:bg-[#263445]">
            <Bot className="h-9 w-9 text-[#B69A72]" />
          </div>
          <span className="-mt-2.5 rounded-full border-2 border-[#B69A72] bg-[#172B45] px-5 py-1.5 text-sm font-bold text-[#FFFFFF] shadow-xl">
            AI Assistant
          </span>
        </motion.button>
        <AiAssistantModal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
