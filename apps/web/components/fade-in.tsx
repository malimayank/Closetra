'use client';

import { motion } from 'framer-motion';
import { motionDurations, motionSprings } from '@/lib/motion';

export const FadeIn = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ ...motionSprings.smooth, duration: motionDurations.base }}
  >
    {children}
  </motion.div>
);
