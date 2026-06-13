'use client';

import { motion } from 'framer-motion';
import { cardHoverVariants, slideUpVariants } from '@/lib/animations';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
}

export default function AnimatedCard({
  children,
  className = '',
  delay = 0,
  onClick,
}: AnimatedCardProps) {
  return (
    <motion.div
      variants={slideUpVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onClick={onClick}
      transition={{
        delay,
      }}
      className={className}
    >
      <motion.div
        variants={cardHoverVariants}
        initial="initial"
        whileHover="hover"
        className="h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
