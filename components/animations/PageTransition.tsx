'use client';

import { motion } from 'framer-motion';
import { pageTransitionVariants } from '@/lib/animations';

interface PageTransitionProps {
  children: React.ReactNode;
  delay?: number;
}

export default function PageTransition({
  children,
  delay = 0,
}: PageTransitionProps) {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        duration: 0.3,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
