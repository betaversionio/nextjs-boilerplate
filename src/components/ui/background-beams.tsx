'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function BackgroundBeams({ className }: { className?: string }) {
  const [beams, setBeams] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    const newBeams = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: (i / 12) * 100,
      delay: Math.random() * 2,
    }));
    setBeams(newBeams);
  }, []);

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className
      )}
    >
      {beams.map((beam) => (
        <motion.div
          key={beam.id}
          className="absolute h-full w-px bg-gradient-to-b from-transparent via-purple-500/50 to-transparent"
          style={{ left: `${beam.x}%` }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scaleY: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: beam.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>
  );
}

export function BackgroundGradientAnimation({
  className,
  children,
  containerClassName,
}: {
  className?: string;
  children?: React.ReactNode;
  containerClassName?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden', containerClassName)}>
      <motion.div
        className={cn(
          'pointer-events-none absolute -inset-[100%] opacity-50',
          className
        )}
        animate={{
          backgroundImage: [
            'radial-gradient(circle at 20% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(74, 222, 128, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(74, 222, 128, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(74, 222, 128, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(74, 222, 128, 0.2) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      {children}
    </div>
  );
}
