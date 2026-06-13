'use client';

import { motion } from 'framer-motion';
import { spinnerVariants, pulseVariants } from '@/lib/animations';

interface AnimatedLoadingProps {
  message?: string;
  variant?: 'spinner' | 'pulse' | 'dots';
}

export default function AnimatedLoading({
  message = 'Loading...',
  variant = 'spinner',
}: AnimatedLoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      {variant === 'spinner' && (
        <motion.div
          variants={spinnerVariants}
          initial="initial"
          animate="animate"
          className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent"
        />
      )}

      {variant === 'pulse' && (
        <motion.div
          variants={pulseVariants}
          initial="initial"
          animate="animate"
          className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
        >
          <div className="w-8 h-8 rounded-full bg-primary" />
        </motion.div>
      )}

      {variant === 'dots' && (
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ y: 0, opacity: 0.5 }}
              animate={{
                y: [-10, 0, -10],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.1,
              }}
              className="w-2 h-2 rounded-full bg-primary"
            />
          ))}
        </div>
      )}

      {message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-sm text-muted-foreground text-center"
        >
          {message}
        </motion.p>
      )}
    </div>
  );
}
