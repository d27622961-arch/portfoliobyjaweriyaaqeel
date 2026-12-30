import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { SelectedWorks } from '../components/SelectedWorks';
import { Journal } from '../components/Journal';
import { Explorations } from '../components/Explorations';
import { Stats } from '../components/Stats';
import { ContactFooter } from '../components/ContactFooter';

interface IndexProps {
  isReady: boolean;
}

export function Index({ isReady }: IndexProps) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 text-[#071B45] min-h-screen bg-white"
    >
      <Hero isReady={isReady} />
      <SelectedWorks />
      <Journal />
      <Explorations />
      <Stats />
      <ContactFooter />
    </motion.main>
  );
}
