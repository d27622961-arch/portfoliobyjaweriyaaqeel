import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { WhiteBluePageBackground } from './components/WhiteBlueArtBackdrop';
import { Index } from './pages/Index';
import { WorkPage } from './pages/WorkPage';
import { JournalPage } from './pages/JournalPage';
import { ResumePage } from './pages/ResumePage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      let attempts = 0;
      let timer = 0;

      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempts < 24) {
          attempts += 1;
          timer = window.setTimeout(tryScroll, 50);
        }
      };

      timer = window.setTimeout(tryScroll, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes({ isReady }: { isReady: boolean }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index isReady={isReady} />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Index isReady={isReady} />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-[#071B45] relative selection:bg-[#0866F5]/20 selection:text-[#071B45]">
        <WhiteBluePageBackground />
        <AnimatePresence>
          {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
        </AnimatePresence>

        <Navbar />
        <ScrollManager />
        <AnimatedRoutes isReady={!isLoading} />
      </div>
    </BrowserRouter>
  );
}
