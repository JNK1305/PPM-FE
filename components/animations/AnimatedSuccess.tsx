'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { successCheckVariants } from '@/lib/animations';

interface AnimatedSuccessProps {
  message: string;
  subMessage?: string;
}

export default function AnimatedSuccess({
  message,
  subMessage,
}: AnimatedSuccessProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <motion.div variants={successCheckVariants} initial="initial" animate="animate">
        <CheckCircle className="text-primary" size={64} />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="text-center"
      >
        <h3 className="text-xl font-bold text-foreground mb-1">
          {message}
        </h3>
        {subMessage && (
          <p className="text-sm text-muted-foreground">
            {subMessage}
          </p>
        )}
      </motion.div>
    </div>
  );
}
